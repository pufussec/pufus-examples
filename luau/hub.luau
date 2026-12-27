local scripts = {
    [1234567890] = "mm2",
    [2345678901] = "jjs",
}


local name = scripts[game.PlaceId]
if not name then
    warn("This game is not supported yet.")
    return
end


loadstring(game:HttpGet("https://script.pufus.win/a8f9k2m1?script=" .. name .. "&key={{PUFUS_KEY}}"))()
