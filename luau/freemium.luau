local premium = "{{PUFUS_IS_PREMIUM}}" == "true"
local reason = "{{PUFUS_FREE_REASON}}"


print(premium and "Thanks for the support!" or "Free version")

if reason == "license_expired" then
    warn("Your key expired, so this is the free version.")
end


-- {{IF_PREMIUM}}
print("Valid until", "{{PUFUS_EXPIRES}}")
-- {{ELSE}}
print("Get a key to use the premium features.")
-- {{END_IF}}
