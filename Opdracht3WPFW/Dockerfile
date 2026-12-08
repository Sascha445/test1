# Stap 1: bouwen met de .NET SDK
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Eerst alleen het projectbestand, zodat de NuGet-packages in een eigen laag worden gecachet
COPY Opdracht3WPFW.csproj ./
RUN dotnet restore

# Dan de rest van de code, en publiceren naar een map
COPY . ./
RUN dotnet publish Opdracht3WPFW.csproj -c Release -o /app/publish --no-restore

# Stap 2: alleen de runtime, zonder SDK, voor een kleinere image
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .

# De container luistert op poort 8080 (HTTP). HTTPS regelt Azure later.
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "Opdracht3WPFW.dll"]