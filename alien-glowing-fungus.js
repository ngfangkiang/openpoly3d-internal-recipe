// Asset: alien_glowing_fungus | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bioluminescent exoplanet fungus cluster with sculpted rock mound, curved stalks, fluted gills, and pulsing spore accents.
export const meta = {
    id: 'alien_glowing_fungus',
    name: 'Alien Glowing Fungus',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'fungus', 'mushroom', 'bioluminescent', 'exoplanet', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyan_spore', options: ['cyan_spore', 'magenta_nebula', 'amber_xeno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasSporeClusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyan Spore Cluster', values: { colorway: 'cyan_spore', accentColor: '', capSpread: 1.0, stalkHeight: 1.0, hasSporeClusters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'cyan_spore', accentColor: '', capSpread: 0.8, stalkHeight: 0.8, hasSporeClusters: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Nebula Giant', values: { colorway: 'magenta_nebula', accentColor: '', capSpread: 1.25, stalkHeight: 1.25, hasSporeClusters: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'cyan_spore', accentColor: '#00E5FF', capSpread: 1.05, stalkHeight: 1.05, hasSporeClusters: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Xeno Canopy', values: { colorway: 'amber_xeno', accentColor: '#FF9E2C', capSpread: 1.15, stalkHeight: 0.9, hasSporeClusters: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_crystal_spire', 'exoplanet_spore_pod', 'bioluminescent_moss_arch', 'xeno_flora_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyan_spore', 'magenta_nebula', 'amber_xeno'], 'cyan_spore');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpread = clamp(options.capSpread, 0.78, 1.25, 1.0);
    const stalkHeight = clamp(options.stalkHeight, 0.8, 1.25, 1.0);
    const hasSporeClusters = options.hasSporeClusters !== undefined ? Boolean(options.hasSporeClusters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpread, stalkHeight, hasSporeClusters, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyan_spore: {
            cap: '#3B48A8', stalk: '#D8D4EC', gills: '#76D7EA',
            rock: '#434A5C', moss: '#2E7D78', crystal: '#68E4FF', glow: '#00E5FF'
        },
        magenta_nebula: {
            cap: '#7A2E8C', stalk: '#EAD9EA', gills: '#F28EC0',
            rock: '#483E56', moss: '#4C6B7E', crystal: '#FF7AD9', glow: '#FF3B6B'
        },
        amber_xeno: {
            cap: '#8E3E2E', stalk: '#EFE0C8', gills: '#F5B864',
            rock: '#4E4642', moss: '#5E7A44', crystal: '#FFD166', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyan_spore;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 0.56 * S,
        moundH: 0.22 * S,
        heroX: 0.04 * S,
        heroZ: 0.02 * S,
        heroTopY: (0.16 + 0.72 * stalkHeight) * S,
        rHeroCap: 0.44 * capSpread * S,
        heroCapH: 0.28 * S,
        rHeroStalkBase: 0.125 * S,
        rHeroStalkTip: 0.072 * S,
        compLX: -0.34 * S,
        compLZ: 0.20 * S,
        compLTopY: (0.14 + 0.40 * stalkHeight) * S,
        rCompLCap: 0.24 * capSpread * S,
        compLCapH: 0.16 * S,
        compRX: 0.35 * S,
        compRZ: -0.19 * S,
        compRTopY: (0.14 + 0.48 * stalkHeight) * S,
        rCompRCap: 0.27 * capSpread * S,
        compRCapH: 0.18 * S
    });

    const matRock = makeMat('mat_fungus_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoMode: 'cool'
    });
    const matMoss = makeMat('mat_fungus_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth', aoMode: 'warm'
    });
    const matStalk = makeMat('mat_fungus_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matCap = makeMat('mat_fungus_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.34, metalness: 0.06, clearcoat: 0.26, clearcoatRoughness: 0.28, aoMode: 'warm'
    });
    const matGills = makeMat('mat_fungus_gills', 'secondary_trim', {
        color: pal.gills, roughness: 0.44, metalness: 0.04,
        emissive: pal.gills, emissiveIntensity: nightMode ? 0.46 : 0.10,
        dayEmissive: pal.gills, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.gills, nightEmissiveIntensity: 0.46
    });
    const matCrystal = makeMat('mat_fungus_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.42,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.52 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
    });
    const matGlow = makeMat('mat_fungus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyan_spore;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fungus_rock) matByName.mat_fungus_rock.color.set(p.rock);
        if (matByName.mat_fungus_moss) matByName.mat_fungus_moss.color.set(p.moss);
        if (matByName.mat_fungus_stalk) matByName.mat_fungus_stalk.color.set(p.stalk);
        if (matByName.mat_fungus_cap) matByName.mat_fungus_cap.color.set(p.cap);
        if (matByName.mat_fungus_gills) {
            matByName.mat_fungus_gills.color.set(p.gills);
            setDayEmissive(matByName.mat_fungus_gills, p.gills, 0.10);
            setNightEmissive(matByName.mat_fungus_gills, p.gills, 0.46);
        }
        if (matByName.mat_fungus_crystal) {
            matByName.mat_fungus_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_fungus_crystal, g, 0.12);
            setNightEmissive(matByName.mat_fungus_crystal, g, 0.52);
        }
        if (matByName.mat_fungus_glow) {
            matByName.mat_fungus_glow.color.set(g);
            setDayEmissive(matByName.mat_fungus_glow, g, 0.38);
            setNightEmissive(matByName.mat_fungus_glow, g, 1.65);
        }
    });

    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], rx: L.rMound, ry: L.moundH * 0.72, rz: L.rMound * 0.94 },
        { op: 'add', pos: [-0.26 * S, 0.10 * S, 0.16 * S], rx: 0.30 * S, ry: 0.15 * S, rz: 0.28 * S },
        { op: 'add', pos: [0.28 * S, 0.11 * S, -0.15 * S], rx: 0.32 * S, ry: 0.16 * S, rz: 0.30 * S },
        { op: 'add', pos: [0.10 * S, 0.14 * S, 0.22 * S], rx: 0.24 * S, ry: 0.13 * S, rz: 0.22 * S },
        { op: 'sub', pos: [-0.14 * S, 0.24 * S, -0.22 * S], r: 0.13 * S },
        { op: 'sub', pos: [0.22 * S, 0.24 * S, 0.18 * S], r: 0.11 * S }
    ], { resolution: lodSeg(24, 16), blend: 0.10 * S, noiseAmp: 0.022 * S, noiseFreq: 4.5, creaseAO: 0.25 });
    moundGeo.computeBoundingBox();
    const moundShiftY = moundGeo.boundingBox ? -moundGeo.boundingBox.min.y : 0;
    moundGeo.translate(0, moundShiftY, 0);
    const moundMesh = markNamedPart(makeMesh('fungus_soil_mound', moundGeo, matRock));
    animGroup.add(moundMesh);

    const rockConfigs = [
        { name: 'base_rock_1', x: -0.42 * S, z: -0.18 * S, r: 0.13 * S, sx: 1.25, sy: 0.72, sz: 0.95, ry: 0.4 },
        { name: 'base_rock_2', x: 0.40 * S, z: 0.22 * S, r: 0.12 * S, sx: 1.15, sy: 0.68, sz: 1.05, ry: 1.2 },
        { name: 'base_rock_3', x: -0.08 * S, z: -0.40 * S, r: 0.14 * S, sx: 1.30, sy: 0.78, sz: 0.92, ry: 2.1 },
        { name: 'base_rock_4', x: 0.12 * S, z: 0.41 * S, r: 0.10 * S, sx: 1.10, sy: 0.62, sz: 0.90, ry: 0.8 }
    ];
    for (const rc of rockConfigs) {
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rc.r, {
            wSeg: 8, hSeg: 6, amp: 0.18, scaleX: rc.sx, scaleY: rc.sy, scaleZ: rc.sz
        })));
        const rMesh = makeMesh(rc.name, rGeo, matRock);
        rMesh.position.set(rc.x, rc.r * rc.sy * 0.68 + 0.02 * S, rc.z);
        rMesh.rotation.set((rand() - 0.5) * 0.12, rc.ry, (rand() - 0.5) * 0.12);
        animGroup.add(rMesh);
    }

    const mossConfigs = [
        { name: 'alien_moss_pad_1', x: -0.18 * S, z: 0.32 * S, r: 0.14 * S, sx: 1.35, sy: 0.48, sz: 1.05 },
        { name: 'alien_moss_pad_2', x: 0.24 * S, z: -0.32 * S, r: 0.15 * S, sx: 1.25, sy: 0.46, sz: 1.15 },
        { name: 'alien_moss_pad_3', x: -0.30 * S, z: -0.02 * S, r: 0.11 * S, sx: 1.15, sy: 0.44, sz: 1.25 }
    ];
    for (const mc of mossConfigs) {
        const mGeo = makeSmoothBlob(mc.r, { wSeg: 9, hSeg: 6, amp: 0.14, scaleX: mc.sx, scaleY: mc.sy, scaleZ: mc.sz });
        const mMesh = makeMesh(mc.name, mGeo, matMoss);
        mMesh.position.set(mc.x, L.moundH * 0.72, mc.z);
        mMesh.rotation.y = rand() * Math.PI;
        animGroup.add(mMesh);
    }

    const crystalConfigs = [
        { name: 'xeno_crystal_hero', x: 0.34 * S, z: 0.14 * S, h: 0.24 * S, r: 0.048 * S, rx: 0.18, rz: -0.26 },
        { name: 'xeno_crystal_mid', x: 0.41 * S, z: 0.06 * S, h: 0.16 * S, r: 0.036 * S, rx: -0.12, rz: -0.38 },
        { name: 'xeno_crystal_back', x: -0.22 * S, z: -0.30 * S, h: 0.18 * S, r: 0.038 * S, rx: -0.24, rz: 0.22 }
    ];
    for (const cc of crystalConfigs) {
        const cLathe = makeLatheProfile([
            [0, 0],
            [cc.r * 0.85, 0.01 * S],
            [cc.r, cc.h * 0.68],
            [cc.r * 0.42, cc.h * 0.88],
            [0, cc.h]
        ], 6);
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(cLathe));
        const cMesh = makeMesh(cc.name, cGeo, matCrystal);
        cMesh.position.set(cc.x, L.moundH * 0.56, cc.z);
        cMesh.rotation.set(cc.rx, rand() * Math.PI, cc.rz);
        animGroup.add(cMesh);
    }

    const rootAngles = [0.35, 1.85, 3.45, 5.10];
    for (let ri = 0; ri < rootAngles.length; ri++) {
        const ang = rootAngles[ri];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rPts = [
            [L.heroX + ca * 0.05 * S, 0.18 * S, L.heroZ + sa * 0.05 * S],
            [L.heroX + ca * 0.18 * S, 0.16 * S, L.heroZ + sa * 0.18 * S],
            [L.heroX + ca * 0.34 * S, 0.10 * S, L.heroZ + sa * 0.34 * S],
            [L.heroX + ca * 0.45 * S, 0.04 * S, L.heroZ + sa * 0.45 * S]
        ];
        const rootGeo = makeTaperedTube(rPts, [0.042 * S, 0.030 * S, 0.018 * S, 0.008 * S], lodSeg(10, 6), lodSeg(8, 6));
        animGroup.add(makeMesh(`mycelium_root_${ri + 1}`, rootGeo, matStalk));
    }

    const heroStalkPts = [
        [L.heroX - 0.02 * S, 0.06 * S, L.heroZ - 0.01 * S],
        [L.heroX - 0.04 * S, L.heroTopY * 0.38, L.heroZ + 0.03 * S],
        [L.heroX + 0.01 * S, L.heroTopY * 0.72, L.heroZ + 0.02 * S],
        [L.heroX, L.heroTopY + 0.04 * S, L.heroZ]
    ];
    const heroStalkGeo = makeTaperedTube(
        heroStalkPts,
        [L.rHeroStalkBase, L.rHeroStalkBase * 0.76, L.rHeroStalkTip * 0.96, L.rHeroStalkTip * 1.18],
        lodSeg(16, 10), lodSeg(14, 8)
    );
    const heroStalk = markNamedPart(makeMesh('hero_fungus_stalk', heroStalkGeo, matStalk));
    animGroup.add(heroStalk);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rHeroStalkTip * 0.85, 0],
        [L.rHeroStalkTip * 1.72, 0.022 * S],
        [L.rHeroStalkTip * 1.56, 0.056 * S],
        [L.rHeroStalkTip * 1.05, 0.082 * S],
        [0, 0.082 * S]
    ], lodSeg(16, 10));
    const heroCollar = markNamedPart(makeMesh('hero_stalk_collar', collarGeo, matGills));
    heroCollar.position.set(L.heroX + 0.004 * S, L.heroTopY * 0.66, L.heroZ + 0.022 * S);
    heroCollar.rotation.set(0.06, 0, -0.05);
    animGroup.add(heroCollar);

    const heroCapGroup = new THREE.Group();
    heroCapGroup.name = 'hero_cap_assembly';
    heroCapGroup.position.set(L.heroX, L.heroTopY, L.heroZ);
    heroCapGroup.rotation.set(0.08, 0, -0.06);
    animGroup.add(heroCapGroup);

    const heroCapProfile = [
        [0, 0.03 * S],
        [L.rHeroCap * 0.88, -0.018 * S],
        [L.rHeroCap * 1.02, 0.016 * S],
        [L.rHeroCap * 0.96, 0.085 * S],
        [L.rHeroCap * 0.78, L.heroCapH * 0.64],
        [L.rHeroCap * 0.44, L.heroCapH * 0.93],
        [0, L.heroCapH]
    ];
    const heroCapGeo = makeLatheProfile(heroCapProfile, lodSeg(24, 14));
    const heroCapMesh = markNamedPart(makeMesh('hero_fungus_cap', heroCapGeo, matCap));
    heroCapGroup.add(heroCapMesh);

    const heroGillGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rHeroCap * 0.24, -0.028 * S],
        [L.rHeroCap * 0.84, -0.008 * S],
        [L.rHeroCap * 0.88, 0.016 * S],
        [0, 0.024 * S]
    ], lodSeg(22, 12));
    const heroGillMesh = markNamedPart(makeMesh('hero_fungus_gills', heroGillGeo, matGills));
    heroCapGroup.add(heroGillMesh);

    const ribGeo = makeRoundedBox(0.016 * S, 0.022 * S, L.rHeroCap * 0.72, 0.005 * S, 1, 2.4);
    for (let gi = 0; gi < 8; gi++) {
        const gAng = (gi / 8) * Math.PI * 2;
        const rib = makeMesh(`hero_gill_rib_${gi + 1}`, ribGeo, matStalk);
        const rMid = L.rHeroCap * 0.46;
        rib.position.set(Math.sin(gAng) * rMid, -0.018 * S, Math.cos(gAng) * rMid);
        rib.rotation.y = gAng;
        heroCapGroup.add(rib);
    }
    ribGeo.dispose();

    const spotBlobGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0 });
    const heroSpots = [
        { ang: 0.25, rFrac: 0.68, yFrac: 0.62, rSpot: 0.052 * S },
        { ang: 1.15, rFrac: 0.56, yFrac: 0.76, rSpot: 0.044 * S },
        { ang: 2.05, rFrac: 0.74, yFrac: 0.52, rSpot: 0.048 * S },
        { ang: 2.95, rFrac: 0.62, yFrac: 0.68, rSpot: 0.046 * S },
        { ang: 3.85, rFrac: 0.72, yFrac: 0.55, rSpot: 0.050 * S },
        { ang: 4.75, rFrac: 0.58, yFrac: 0.74, rSpot: 0.042 * S },
        { ang: 5.55, rFrac: 0.76, yFrac: 0.48, rSpot: 0.046 * S },
        { ang: 0.65, rFrac: 0.26, yFrac: 0.94, rSpot: 0.042 * S },
        { ang: 3.40, rFrac: 0.30, yFrac: 0.92, rSpot: 0.038 * S }
    ];
    for (let si = 0; si < heroSpots.length; si++) {
        const sp = heroSpots[si];
        const spot = makeMesh(`hero_glow_spot_${si + 1}`, spotBlobGeo, matGlow);
        const rad = L.rHeroCap * sp.rFrac;
        spot.position.set(Math.cos(sp.ang) * rad, L.heroCapH * sp.yFrac, Math.sin(sp.ang) * rad);
        spot.scale.setScalar(sp.rSpot);
        const slopeTilt = sp.rFrac * 0.78;
        spot.rotation.set(Math.sin(sp.ang) * slopeTilt, 0, -Math.cos(sp.ang) * slopeTilt);
        heroCapGroup.add(spot);
    }

    const companions = [
        {
            tag: 'l', x: L.compLX, z: L.compLZ, topY: L.compLTopY,
            rCap: L.rCompLCap, capH: L.compLCapH, leanX: -0.07 * S, leanZ: 0.05 * S,
            tiltX: 0.16, tiltZ: 0.22
        },
        {
            tag: 'r', x: L.compRX, z: L.compRZ, topY: L.compRTopY,
            rCap: L.rCompRCap, capH: L.compRCapH, leanX: 0.08 * S, leanZ: -0.05 * S,
            tiltX: -0.15, tiltZ: -0.20
        }
    ];
    for (const c of companions) {
        const cPts = [
            [c.x * 0.85, 0.05 * S, c.z * 0.85],
            [c.x + c.leanX * 0.55, c.topY * 0.48, c.z + c.leanZ * 0.55],
            [c.x + c.leanX, c.topY + 0.025 * S, c.z + c.leanZ]
        ];
        const cStalkGeo = makeTaperedTube(cPts, [0.068 * S, 0.048 * S, 0.044 * S], lodSeg(12, 8), lodSeg(10, 6));
        animGroup.add(markNamedPart(makeMesh(`companion_stalk_${c.tag}`, cStalkGeo, matStalk)));

        const cCapGroup = new THREE.Group();
        cCapGroup.name = `companion_cap_group_${c.tag}`;
        cCapGroup.position.set(c.x + c.leanX, c.topY, c.z + c.leanZ);
        cCapGroup.rotation.set(c.tiltX, 0, c.tiltZ);
        animGroup.add(cCapGroup);

        const cCapGeo = makeLatheProfile([
            [0, 0.02 * S],
            [c.rCap * 0.88, -0.012 * S],
            [c.rCap * 1.02, 0.014 * S],
            [c.rCap * 0.92, c.capH * 0.36],
            [c.rCap * 0.62, c.capH * 0.78],
            [0, c.capH]
        ], lodSeg(18, 12));
        cCapGroup.add(markNamedPart(makeMesh(`companion_cap_${c.tag}`, cCapGeo, matCap)));

        const cGillGeo = makeLatheProfile([
            [0, -0.016 * S],
            [c.rCap * 0.84, -0.004 * S],
            [c.rCap * 0.86, 0.012 * S],
            [0, 0.016 * S]
        ], lodSeg(16, 10));
        cCapGroup.add(makeMesh(`companion_gills_${c.tag}`, cGillGeo, matGills));

        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + (c.tag === 'l' ? 0.3 : 1.1);
            const rFrac = k === 0 ? 0.28 : 0.64;
            const yFrac = k === 0 ? 0.90 : 0.60;
            const sp = makeMesh(`companion_spot_${c.tag}_${k + 1}`, spotBlobGeo, matGlow);
            sp.position.set(Math.cos(ang) * c.rCap * rFrac, c.capH * yFrac, Math.sin(ang) * c.rCap * rFrac);
            sp.scale.setScalar((k === 0 ? 0.032 : 0.028) * S);
            const tilt = rFrac * 0.72;
            sp.rotation.set(Math.sin(ang) * tilt, 0, -Math.cos(ang) * tilt);
            cCapGroup.add(sp);
        }
    }

    const beaconPivot = mountPivotAtLocal('beacon_core', animGroup, [L.heroX, L.heroTopY + L.heroCapH * 0.5, L.heroZ], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.6 }
    });

    if (hasSporeClusters) {
        const sprouts = [
            { tag: 'f', x: 0.21 * S, z: 0.31 * S, h: 0.22 * S, rCap: 0.095 * S },
            { tag: 'b', x: -0.26 * S, z: -0.28 * S, h: 0.24 * S, rCap: 0.105 * S }
        ];
        for (const sp of sprouts) {
            const sPts = [
                [sp.x, 0.06 * S, sp.z],
                [sp.x * 1.06, sp.h * 0.56, sp.z * 1.06],
                [sp.x * 1.12, sp.h, sp.z * 1.12]
            ];
            animGroup.add(makeMesh(`baby_sprout_stalk_${sp.tag}`, makeTaperedTube(sPts, [0.030 * S, 0.022 * S, 0.020 * S], 8, 8), matStalk));
            const bCapGeo = makeLatheProfile([
                [0, 0],
                [sp.rCap * 0.96, 0.008 * S],
                [sp.rCap * 0.82, sp.rCap * 0.58],
                [0, sp.rCap * 0.84]
            ], 14);
            const bCap = makeMesh(`baby_sprout_cap_${sp.tag}`, bCapGeo, matCap);
            bCap.position.set(sp.x * 1.12, sp.h - 0.01 * S, sp.z * 1.12);
            animGroup.add(bCap);
            const bTip = makeMesh(`baby_sprout_glow_${sp.tag}`, spotBlobGeo, matGlow);
            bTip.position.set(sp.x * 1.12, sp.h + sp.rCap * 0.72, sp.z * 1.12);
            bTip.scale.setScalar(0.028 * S);
            animGroup.add(bTip);
        }

        const tendrilAngles = [0.6, 2.2, 3.8, 5.4];
        const bulbGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.08 });
        for (let ti = 0; ti < tendrilAngles.length; ti++) {
            const ang = tendrilAngles[ti];
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const tPts = [
                [L.heroX + ca * 0.06 * S, L.heroTopY - 0.06 * S, L.heroZ + sa * 0.06 * S],
                [L.heroX + ca * (L.rHeroCap * 0.78), L.heroTopY - 0.14 * S, L.heroZ + sa * (L.rHeroCap * 0.78)],
                [L.heroX + ca * (L.rHeroCap * 1.06), L.heroTopY - 0.06 * S, L.heroZ + sa * (L.rHeroCap * 1.06)]
            ];
            animGroup.add(makeMesh(`spore_tendril_${ti + 1}`, makeTaperedTube(tPts, [0.014 * S, 0.010 * S, 0.007 * S], 10, 6), matGills));
            const bulb = makeMesh(`spore_tendril_bulb_${ti + 1}`, bulbGeo, matGlow);
            bulb.position.set(tPts[2][0], tPts[2][1], tPts[2][2]);
            animGroup.add(bulb);
        }
        bulbGeo.dispose();

        const orbGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        const orbSpecs = [
            [L.rHeroCap * 0.92, 0.22 * S, 0.24 * S, 1.0],
            [-L.rHeroCap * 0.86, 0.28 * S, -0.18 * S, 0.85],
            [0.18 * S, 0.34 * S, -L.rHeroCap * 0.78, 0.90],
            [-0.22 * S, 0.14 * S, L.rHeroCap * 0.88, 0.78]
        ];
        for (let oi = 0; oi < orbSpecs.length; oi++) {
            const [ox, oy, oz, sc] = orbSpecs[oi];
            const orb = makeMesh(`floating_spore_${oi + 1}`, orbGeo, matGlow, false);
            orb.position.set(ox, oy, oz);
            orb.scale.setScalar(sc);
            orb.userData.allowFloat = true;
            beaconPivot.add(orb);
        }
        orbGeo.dispose();
    }

    spotBlobGeo.dispose();

    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.moundH * 0.78, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.heroX, L.heroTopY + L.heroCapH, L.heroZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_fungus_cluster', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(moundMesh, { name: 'col_fungus_mound', type: 'sphere', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}