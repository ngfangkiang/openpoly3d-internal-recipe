// Asset: hex_farmland_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m hex farmland diorama with stepped terraces, tilled wheat rows, barn, silo, and stone well.

export const meta = {
    id: 'hex_farmland_tile',
    name: 'Hex Farmland Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'resource_deposit'],
    sceneTags: ['hex', 'tile', 'strategy', 'farmland', 'wheat', 'farm', 'plains', 'agriculture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'golden_harvest', options: ['golden_harvest', 'spring_sprout', 'autumn_orchard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        cropRowCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasBarnAndSilo: { type: 'boolean', group: 'structure', default: true },
        hasFenceAndWell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Harvest Farmstead', values: { season: 'golden_harvest', accentColor: '', elevationLevel: 2, cropRowCount: 4, hasBarnAndSilo: true, hasFenceAndWell: true, nightMode: false } },
        compact_min: { label: 'Low Spring Meadow Plot', values: { season: 'spring_sprout', accentColor: '', elevationLevel: 1, cropRowCount: 2, hasBarnAndSilo: false, hasFenceAndWell: false, nightMode: false } },
        grand_max: { label: 'Highland Terraced Estate', values: { season: 'golden_harvest', accentColor: '', elevationLevel: 4, cropRowCount: 6, hasBarnAndSilo: true, hasFenceAndWell: true, nightMode: false } },
        night_or_state: { label: 'Lantern-Lit Autumn Farm', values: { season: 'autumn_orchard', accentColor: '#FF9E2C', elevationLevel: 3, cropRowCount: 5, hasBarnAndSilo: true, hasFenceAndWell: true, nightMode: true } },
        alt_silhouette: { label: 'Open Well & Pasture', values: { season: 'autumn_orchard', accentColor: '#E85D4A', elevationLevel: 3, cropRowCount: 4, hasBarnAndSilo: false, hasFenceAndWell: true, nightMode: false } }
    },
    relatedAssets: ['hex_windmill_tile', 'hex_pasture_tile', 'hex_river_crossing_tile', 'hex_village_settlement_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeFlaredRoof, makeRecessedPanel,
        makeStrutBetween, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['golden_harvest', 'spring_sprout', 'autumn_orchard'], 'golden_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const cropRowCount = clampInt(options.cropRowCount, 2, 6, 4);
    const hasBarnAndSilo = options.hasBarnAndSilo !== undefined ? Boolean(options.hasBarnAndSilo) : true;
    const hasFenceAndWell = options.hasFenceAndWell !== undefined ? Boolean(options.hasFenceAndWell) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, elevationLevel, cropRowCount, hasBarnAndSilo, hasFenceAndWell, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        golden_harvest: {
            bedrock: '#4D525B', cap: '#5EA846', terraceStone: '#7A828E', soil: '#6B482C',
            crop: '#E5B94C', foliage: '#3B7D3E', wood: '#9C6B3F', barn: '#C4453B',
            roof: '#525964', metal: '#B8C4D0', water: '#4FA8D8', glow: '#FF9E2C'
        },
        spring_sprout: {
            bedrock: '#4A525C', cap: '#62B852', terraceStone: '#7E8894', soil: '#5E3F27',
            crop: '#8EC957', foliage: '#398A4C', wood: '#A47549', barn: '#C95645',
            roof: '#4B5A6B', metal: '#C2CDD8', water: '#58BCE6', glow: '#FFB74D'
        },
        autumn_orchard: {
            bedrock: '#47434B', cap: '#8A9642', terraceStone: '#747078', soil: '#5B3A24',
            crop: '#D69A3A', foliage: '#C26330', wood: '#885A34', barn: '#A63A32',
            roof: '#4A434A', metal: '#C6B38E', water: '#4A96BA', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.golden_harvest;
    const barnHex = resolveHex(accentColor, pal.barn);
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH + 0.004;
    const topR = elevationLevel === 1 ? 0.88 : (0.88 - (elevationLevel - 2) * 0.075);
    const topApothem = topR * 0.866;

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        tierH,
        topY,
        topR,
        topApothem,
        plotCx: -0.22 * topApothem,
        plotCz: 0.20 * topApothem,
        plotW: 0.54 * topApothem,
        plotD: 0.46 * topApothem,
        barnCx: 0.24 * topApothem,
        barnCz: -0.26 * topApothem,
        barnW: 0.34 * topApothem,
        barnD: 0.26 * topApothem,
        barnH: 0.21,
        siloCx: 0.47 * topApothem,
        siloCz: -0.10 * topApothem,
        rSilo: 0.105 * topApothem,
        siloH: 0.29,
        wellCx: 0.32 * topApothem,
        wellCz: 0.26 * topApothem,
        rWell: 0.098 * topApothem,
        signCx: -0.06 * topApothem,
        signCz: 0.52 * topApothem,
        elevationLevel,
        cropRowCount
    });

    const weathering = roleProfile.weatheringPreset || 'subtle';
    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone', weathering
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.84, metalness: 0.02, weathering
    });
    const matStone = makeMat('mat_hex_stone', 'stone_mineral', {
        color: pal.terraceStone, roughness: 0.87, metalness: 0.03, microTexture: true, microKind: 'stone', weathering
    });
    const matSoil = makeMat('mat_hex_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microTexture: true, microKind: 'stone'
    });
    const matCrop = makeMat('mat_hex_crop', 'primary_surface', {
        color: pal.crop, roughness: 0.78, metalness: 0.02
    });
    const matFoliage = makeMat('mat_hex_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matWood = makeMat('mat_hex_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering
    });
    const matBarn = makeMat('mat_hex_barn', 'cloth_accent', {
        color: barnHex, roughness: 0.54, metalness: 0.04, microTexture: true, microKind: 'wood'
    });
    const matRoof = makeMat('mat_hex_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'roof_tiles'
    });
    const matMetal = makeMat('mat_hex_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'metal'
    });
    const matWater = makeMat('mat_hex_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.15
    });
    const matLantern = makeMat('mat_hex_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_farm_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 18);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.72);
        ctx.quadraticCurveTo(w * 0.30, h * 0.44, w * 0.38, h * 0.28);
        ctx.stroke();

        ctx.fillStyle = '#E5B94C';
        for (let i = 0; i < 4; i++) {
            const gy = h * (0.34 + i * 0.09);
            const gx = w * (0.35 - i * 0.02);
            ctx.beginPath();
            ctx.ellipse(gx - 12, gy, 10, 5, -0.5, 0, Math.PI * 2);
            ctx.ellipse(gx + 12, gy - 4, 10, 5, 0.5, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FARM', w * 0.48, h * 0.52, w * 0.40);
    }, { width: 256, height: 160, transparent: true, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.golden_harvest;
        const bHex = rHex(applied.accentColor, p.barn);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_hex_stone) matByName.mat_hex_stone.color.set(p.terraceStone);
        if (matByName.mat_hex_soil) matByName.mat_hex_soil.color.set(p.soil);
        if (matByName.mat_hex_crop) matByName.mat_hex_crop.color.set(p.crop);
        if (matByName.mat_hex_foliage) matByName.mat_hex_foliage.color.set(p.foliage);
        if (matByName.mat_hex_wood) matByName.mat_hex_wood.color.set(p.wood);
        if (matByName.mat_hex_barn) matByName.mat_hex_barn.color.set(bHex);
        if (matByName.mat_hex_roof) matByName.mat_hex_roof.color.set(p.roof);
        if (matByName.mat_hex_metal) matByName.mat_hex_metal.color.set(p.metal);
        if (matByName.mat_hex_water) matByName.mat_hex_water.color.set(p.water);
        if (matByName.mat_hex_lantern) {
            matByName.mat_hex_lantern.color.set(gHex);
            setDayEmissive(matByName.mat_hex_lantern, gHex, 0.28);
            setNightEmissive(matByName.mat_hex_lantern, gHex, 1.55);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.990), 0.056, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.024, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = 0.88 - (lv - 1) * 0.075;
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matCap : matStone));
        tMesh.position.set(0, lv * L.tierH + 0.004 - (L.tierH + 0.02) * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const plotGeo = makeRoundedBox(L.plotW, 0.032, L.plotD, 0.010, { segments: 2, smoothness: 2.3 });
    const plotMesh = markNamedPart(makeMesh('hex_tilled_plot', plotGeo, matSoil));
    plotMesh.position.set(L.plotCx, L.topY + 0.002, L.plotCz);
    animGroup.add(plotMesh);
    plotGeo.dispose();

    const furrowGap = (L.plotD * 0.80) / L.cropRowCount;
    const furrowGeo = makeRoundedBox(L.plotW * 0.86, 0.024, Math.min(0.036, furrowGap * 0.55), 0.008, { segments: 2, smoothness: 2.2 });
    const stalkGeo = makeSmoothBlob(0.028, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 0.85, scaleY: 1.85, scaleZ: 0.85 });
    for (let r = 0; r < L.cropRowCount; r++) {
        const fz = L.plotCz - L.plotD * 0.40 + (r + 0.5) * furrowGap;
        const fMesh = makeMesh(`hex_furrow_${r + 1}`, furrowGeo, matSoil);
        fMesh.position.set(L.plotCx, L.topY + 0.018, fz);
        animGroup.add(fMesh);

        const stalksPerRow = 3;
        for (let s = 0; s < stalksPerRow; s++) {
            const sx = L.plotCx - L.plotW * 0.30 + (s / (stalksPerRow - 1)) * L.plotW * 0.60 + (rand() - 0.5) * 0.012;
            const cMesh = makeMesh(`hex_crop_sheaf_${r + 1}_${s + 1}`, stalkGeo, matCrop);
            cMesh.position.set(sx, L.topY + 0.052, fz + (rand() - 0.5) * 0.008);
            cMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(cMesh);
        }
    }
    furrowGeo.dispose();
    stalkGeo.dispose();

    const rBale = 0.038;
    const baleLen = 0.095;
    const baleGeo = makeLatheProfile([
        [0, -baleLen * 0.5], [rBale * 0.86, -baleLen * 0.5], [rBale, -baleLen * 0.42],
        [rBale, baleLen * 0.42], [rBale * 0.86, baleLen * 0.5], [0, baleLen * 0.5]
    ], 10);
    const bandGeo = makeLatheProfile([
        [rBale * 0.96, -0.006], [rBale * 1.07, -0.006], [rBale * 1.07, 0.006], [rBale * 0.96, 0.006]
    ], 10);
    const baleSpecs = [
        { x: -0.35 * L.topApothem, z: -0.22 * L.topApothem, ry: 0.42 },
        { x: -0.21 * L.topApothem, z: -0.32 * L.topApothem, ry: -0.28 }
    ];
    for (let bi = 0; bi < baleSpecs.length; bi++) {
        const b = baleSpecs[bi];
        const bale = markNamedPart(makeMesh(`hex_hay_bale_${bi + 1}`, baleGeo, matCrop));
        bale.position.set(b.x, L.topY + rBale * 0.84, b.z);
        bale.rotation.set(0, b.ry, Math.PI * 0.5);
        const band = makeMesh(`hex_hay_band_${bi + 1}`, bandGeo, matWood);
        band.position.copy(bale.position);
        band.rotation.copy(bale.rotation);
        animGroup.add(bale, band);
    }
    baleGeo.dispose();
    bandGeo.dispose();

    if (hasBarnAndSilo) {
        const plinthGeo = makeRoundedBox(L.barnW + 0.024, 0.044, L.barnD + 0.024, 0.008, { segments: 2, smoothness: 2.3 });
        const plinth = markNamedPart(makeMesh('hex_barn_plinth', plinthGeo, matStone));
        plinth.position.set(L.barnCx, L.topY + 0.008, L.barnCz);
        animGroup.add(plinth);
        plinthGeo.dispose();

        const bodyGeo = makeRoundedBox(L.barnW, L.barnH, L.barnD, 0.012, { segments: 2, smoothness: 2.3 });
        const barnBody = markNamedPart(makeMesh('hex_barn_body', bodyGeo, matBarn));
        barnBody.position.set(L.barnCx, L.topY + 0.022 + L.barnH * 0.5, L.barnCz);
        animGroup.add(barnBody);
        bodyGeo.dispose();

        const roofW = L.barnW + 0.056;
        const roofD = L.barnD + 0.052;
        const roofPitch = 0.115;
        const roofGeo = makeFlaredRoof(roofW, roofPitch, roofD, 0.022, 0.018, { ridgeAxis: 'x' });
        const barnRoof = markNamedPart(makeMesh('hex_barn_roof', roofGeo, matRoof));
        barnRoof.position.set(L.barnCx, L.topY + 0.022 + L.barnH - 0.008, L.barnCz);
        animGroup.add(barnRoof);
        roofGeo.dispose();

        const doorGeo = makeRecessedPanel(L.barnW * 0.42, L.barnH * 0.56, 0.024, 0.014, 0.012, 0.004, { face: '+z' });
        const barnDoor = makeMesh('hex_barn_door', doorGeo, matWood);
        barnDoor.position.set(L.barnCx, L.topY + 0.022 + L.barnH * 0.28, L.barnCz + L.barnD * 0.5 + 0.004);
        animGroup.add(barnDoor);
        doorGeo.dispose();

        const winGeo = makeRoundedBox(L.barnW * 0.24, 0.036, 0.018, 0.005, { segments: 2, smoothness: 2.2 });
        const loftWin = makeMesh('hex_barn_loft_window', winGeo, matLantern, false);
        loftWin.position.set(L.barnCx, L.topY + 0.022 + L.barnH * 0.78, L.barnCz + L.barnD * 0.5 + 0.004);
        const backWin = makeMesh('hex_barn_back_window', winGeo, matLantern, false);
        backWin.position.set(L.barnCx, L.topY + 0.022 + L.barnH * 0.62, L.barnCz - L.barnD * 0.5 - 0.004);
        animGroup.add(loftWin, backWin);
        winGeo.dispose();

        const chimGeo = makeRoundedBox(0.038, 0.095, 0.038, 0.006, { segments: 2, smoothness: 2.2 });
        const chimney = makeMesh('hex_barn_chimney', chimGeo, matStone);
        chimney.position.set(L.barnCx - L.barnW * 0.26, L.topY + 0.022 + L.barnH + 0.068, L.barnCz - L.barnD * 0.20);
        animGroup.add(chimney);
        chimGeo.dispose();

        const rS = L.rSilo;
        const sH = L.siloH;
        const siloGeo = makeLatheProfile([
            [0, -0.016], [rS * 1.06, -0.016], [rS * 1.06, 0.024], [rS, 0.032],
            [rS, sH * 0.74], [rS * 1.05, sH * 0.76], [rS * 0.98, sH * 0.80],
            [rS * 0.78, sH * 0.91], [rS * 0.40, sH * 0.98], [0, sH]
        ], 12);
        const siloMesh = markNamedPart(makeMesh('hex_grain_silo', siloGeo, matMetal));
        siloMesh.position.set(L.siloCx, L.topY, L.siloCz);
        animGroup.add(siloMesh);
        siloGeo.dispose();

        const chute = makeStrutBetween(
            'hex_silo_chute',
            [L.barnCx + L.barnW * 0.36, L.topY + 0.14, L.barnCz + 0.02],
            [L.siloCx - rS * 0.55, L.topY + 0.18, L.siloCz - 0.01],
            0.016, matWood, { embed: 0.018, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(chute);
    }

    if (hasFenceAndWell) {
        const rW = L.rWell;
        const wellCurbGeo = makeLatheProfile([
            [0, -0.016], [rW * 1.06, -0.016], [rW * 1.06, 0.016], [rW, 0.024],
            [rW, 0.072], [rW * 1.05, 0.082], [rW * 0.72, 0.082], [rW * 0.72, 0.050], [0, 0.050]
        ], 12);
        const wellCurb = markNamedPart(makeMesh('hex_stone_well', wellCurbGeo, matStone));
        wellCurb.position.set(L.wellCx, L.topY, L.wellCz);
        animGroup.add(wellCurb);
        wellCurbGeo.dispose();

        const waterGeo = makeLatheProfile([[0, 0], [rW * 0.71, 0], [rW * 0.71, 0.012], [0, 0.012]], 12);
        const wellWater = makeMesh('hex_well_water', waterGeo, matWater, false);
        wellWater.position.set(L.wellCx, L.topY + 0.054, L.wellCz);
        animGroup.add(wellWater);
        waterGeo.dispose();

        for (const [si, sx] of [[1, -rW * 0.80], [2, rW * 0.80]]) {
            makeStrutBetween(
                `hex_well_post_${si}`,
                [L.wellCx + sx, L.topY + 0.068, L.wellCz],
                [L.wellCx + sx, L.topY + 0.175, L.wellCz],
                0.011, matWood, { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
        const wellRoofGeo = makeFlaredRoof(rW * 2.35, 0.058, rW * 1.85, 0.014, 0.008, { ridgeAxis: 'x' });
        const wellRoof = makeMesh('hex_well_roof', wellRoofGeo, matRoof);
        wellRoof.position.set(L.wellCx, L.topY + 0.168, L.wellCz);
        animGroup.add(wellRoof);
        wellRoofGeo.dispose();

        const fBaseZ = L.plotCz - L.plotD * 0.5 - 0.028;
        const postXs = [L.plotCx - L.plotW * 0.44, L.plotCx - L.plotW * 0.14, L.plotCx + L.plotW * 0.16, L.plotCx + L.plotW * 0.44];
        const postGeo = makeRoundedBox(0.022, 0.088, 0.022, 0.005, { segments: 2, smoothness: 2.2 });
        for (let pi = 0; pi < postXs.length; pi++) {
            const pMesh = makeMesh(`hex_fence_post_${pi + 1}`, postGeo, matWood);
            pMesh.position.set(postXs[pi], L.topY + 0.032, fBaseZ);
            animGroup.add(pMesh);
            if (pi > 0) {
                for (const [ri, ry] of [[1, 0.032], [2, 0.060]]) {
                    makeStrutBetween(
                        `hex_fence_rail_${pi}_${ri}`,
                        [postXs[pi - 1], L.topY + ry, fBaseZ],
                        [postXs[pi], L.topY + ry, fBaseZ],
                        0.007, matWood, { embed: 0.008, radialSeg: 6, parent: animGroup }
                    );
                }
            }
        }
        postGeo.dispose();

        const lanX = 0.06 * L.topApothem;
        const lanZ = -0.18 * L.topApothem;
        makeStrutBetween(
            'hex_lantern_post',
            [lanX, L.topY - 0.012, lanZ],
            [lanX, L.topY + 0.165, lanZ],
            0.011, matWood, { embed: 0.008, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'hex_lantern_arm',
            [lanX, L.topY + 0.155, lanZ],
            [lanX, L.topY + 0.155, lanZ + 0.044],
            0.008, matWood, { embed: 0.008, radialSeg: 6, parent: animGroup }
        );
        const lanGeo = makeRoundedBox(0.028, 0.038, 0.028, 0.007, { segments: 2, smoothness: 2.2 });
        const lantern = markNamedPart(makeMesh('hex_farm_lantern', lanGeo, matLantern, false));
        lantern.position.set(lanX, L.topY + 0.132, lanZ + 0.040);
        animGroup.add(lantern);
        lanGeo.dispose();
    }

    makeStrutBetween(
        'hex_sign_post',
        [L.signCx, L.topY - 0.012, L.signCz],
        [L.signCx, L.topY + 0.105, L.signCz],
        0.011, matWood, { embed: 0.008, radialSeg: 6, parent: animGroup }
    );
    const signBoardGeo = makeRoundedBox(0.135, 0.082, 0.020, 0.005, { segments: 2, smoothness: 2.2 });
    const signBoard = markNamedPart(makeMesh('hex_farm_signboard', signBoardGeo, matWood));
    signBoard.position.set(L.signCx, L.topY + 0.095, L.signCz + 0.006);
    animGroup.add(signBoard);
    signBoardGeo.dispose();
    mountSurfaceDecal('hex_farm_sign_decal', signBoard, matSignDecal, [0.115, 0.068], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const bushGeo = makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.05 });
    const bushPos = [
        [-0.45 * L.topApothem, -0.02 * L.topApothem],
        [0.02 * L.topApothem, -0.45 * L.topApothem]
    ];
    for (let bi = 0; bi < bushPos.length; bi++) {
        const bMesh = makeMesh(`hex_orchard_bush_${bi + 1}`, bushGeo, matFoliage);
        bMesh.position.set(bushPos[bi][0], L.topY + 0.042, bushPos[bi][1]);
        bMesh.rotation.y = bi * 1.4;
        animGroup.add(bMesh);
    }
    bushGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.046, 0)));
    const stoneSpots = [
        [-0.42 * L.topApothem, 0.44 * L.topApothem],
        [0.44 * L.topApothem, 0.08 * L.topApothem],
        [-0.14 * L.topApothem, -0.46 * L.topApothem]
    ];
    for (let si = 0; si < stoneSpots.length; si++) {
        const st = makeMesh(`hex_field_stone_${si + 1}`, rockGeo, si % 2 === 0 ? matStone : matBedrock);
        st.position.set(stoneSpots[si][0], L.topY + 0.016, stoneSpots[si][1]);
        st.scale.set(1.18, 0.58, 0.92);
        st.rotation.y = si * 1.1;
        animGroup.add(st);
    }
    rockGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}