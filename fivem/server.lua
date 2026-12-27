local conf = json.decode(LoadResourceFile(GetCurrentResourceName(), "config.json"))



local function check(ip, done)
    PerformHttpRequest("https://api.pufus.win/api/vpn/" .. ip, function(status, body)
        local data = status == 200 and json.decode(body)
        done(data and data.detected or false)
    end, "GET", "", { ["Authorization"] = "Bearer " .. conf.key })
end



AddEventHandler("playerConnecting", function(_, _, deferrals)
    local ip = GetPlayerEndpoint(source)

    deferrals.defer()
    Wait(0)
    deferrals.update("Checking your connection...")

    check(ip, function(found)
        if found then
            deferrals.done("Turn off your VPN to join this server.")
        else
            deferrals.done()
        end
    end)
end)
