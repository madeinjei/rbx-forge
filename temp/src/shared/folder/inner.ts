
const Services = require(game.FindFirstChild("ReplicatedStorage")!.FindFirstChild("rbxts_include")!
	.FindFirstChild("node_modules")!
	.FindFirstChild("@rbxts")!
	.FindFirstChild("services")! as ModuleScript) as { Players: { GetPlayers: () => Player[] } };

const Players = Services.Players;

print(Players.GetPlayers());