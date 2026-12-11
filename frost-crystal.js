// Asset: frost_crystal | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'frost_crystal',
    name: 'Frost Crystal Cluster',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_core', 'biome_scatter', 'night_glow'],
    sceneTags: ['crystal', 'frost', 'ice', 'arctic', 'tundra', 'magic', 'mineral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'permafrost_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        clusterDensity: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasRunicPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Hero Cluster',
            values: { colorway: 'glacier_cyan', accentColor: '', spireHeight: 1.05, clusterDensity: 5, hasRunicPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Frost Outcrop',
            values: { colorway: 'glacier_cyan', accentColor: '', spireHeight: 0.75, clusterDensity: 3, hasRunicPedestal: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Cobalt Spire Sanctum',
            values: { colorway: 'permafrost_cobalt', accentColor: '', spireHeight: 1.35, clusterDensity: 7, hasRunicPedestal: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Aurora Night Beacon',
            values: { colorway: 'aurora_violet', accentColor: '#00E5FF', spireHeight: 1.15, clusterDensity: 5, hasRunicPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Raw Violet Shard Field',
            values: { colorway: 'aurora_violet', accentColor: '#7CE8FF', spireHeight: 0.90, clusterDensity: 7, hasRunicPedestal: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['arctic_ice_arch', 'frozen_rune_obelisk', 'glacier_golem', 'snow_pine_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeFaceted, makeSmoothBlob, makeImplicitBlob,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'permafrost_cobalt'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.75, 1.35, 1.05);
    const clusterDensity = clampInt(options.clusterDensity, 3, 7, 5);
    const hasRunicPedestal = options.hasRunicPedestal !== undefined ? Boolean(options.hasRunicPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterDensity, hasRunicPedestal, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: {
            crystalOuter: '#7CE8FF',
            crystalSolid: '#4AB8E8',
            coreGlow: '#00E5FF',
            basalt: '#4B5768',
            snow: '#EEF5FB',
            metal: '#B8C4D0'
        },
        aurora_violet: {
            crystalOuter: '#B89CFF',
            crystalSolid: '#7E64D9',
            coreGlow: '#9C5CFF',
            basalt: '#46495E',
            snow: '#EDF0FA',
            metal: '#C4C2D6'
        },
        permafrost_cobalt: {
            crystalOuter: '#66B8FF',
            crystalSolid: '#2F6FD6',
            coreGlow: '#38D6FF',
            basalt: '#3F4B5C',
            snow: '#E9F2FA',
            metal: '#A8B8C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.coreGlow);

    const L = strictLayout({
        S,
        clusterDensity,
        hasRunicPedestal: hasRunicPedestal ? 1 : 0,
        rPlinth: 0.46 * S,
        rockH: 0.22 * S,
        rockTopY: 0.19 * S,
        heroH: spireHeight * S,
        rHeroBase: 0.155 * S,
        rHeroShoulder: 0.175 * S,
        collarH: 0.085 * S,
        rCollarOuter: 0.50 * S,
        rCollarInner: 0.36 * S
    });

    const matBasalt = makeMat('mat_frost_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.89, metalness: 0.03,
        microKind: 'stone', aoMode: 'cool', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSnow = makeMat('mat_frost_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.01, aoMode: 'cool'
    });
    const matCrystalOuter = makeMat('mat_frost_crystal_outer', 'glass_clear', {
        color: pal.crystalOuter, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08, renderOrder: 2, aoMode: 'cool'
    });
    const matCrystalSolid = makeMat('mat_frost_crystal_solid', 'secondary_trim', {
        color: pal.crystalSolid, roughness: 0.16, metalness: 0.16,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12, aoMode: 'cool'
    });
    const matCore = makeMat('mat_frost_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true, aoMode: 'cool'
    });
    registerMaterialEffect(matCore, { pulseHz: 0.55, pulseAmpRange: [0.76, 1.24] });

    const matSilver = makeMat('mat_frost_silver', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });

    const matRuneDecal = makeCanvasDecal('mat_frost_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.round(w * 0.036);
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        // Outer frost diamond border
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.10);
        ctx2d.lineTo(w * 0.84, cy);
        ctx2d.lineTo(cx, h * 0.90);
        ctx2d.lineTo(w * 0.16, cy);
        ctx2d.closePath();
        ctx2d.stroke();
        // Central vertical frost axis + 6-point snow crystal rays
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.20);
        ctx2d.lineTo(cx, h * 0.80);
        ctx2d.moveTo(w * 0.28, h * 0.35);
        ctx2d.lineTo(w * 0.72, h * 0.65);
        ctx2d.moveTo(w * 0.72, h * 0.35);
        ctx2d.lineTo(w * 0.28, h * 0.65);
        ctx2d.stroke();
        // Inner core diamond
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.42);
        ctx2d.lineTo(w * 0.58, cy);
        ctx2d.lineTo(cx, h * 0.58);
        ctx2d.lineTo(w * 0.42, cy);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.22, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.coreGlow);
        if (matByName.mat_frost_basalt) matByName.mat_frost_basalt.color.set(p.basalt);
        if (matByName.mat_frost_snow) matByName.mat_frost_snow.color.set(p.snow);
        if (matByName.mat_frost_crystal_outer) matByName.mat_frost_crystal_outer.color.set(p.crystalOuter);
        if (matByName.mat_frost_crystal_solid) matByName.mat_frost_crystal_solid.color.set(p.crystalSolid);
        if (matByName.mat_frost_silver) matByName.mat_frost_silver.color.set(p.metal);
        if (matByName.mat_frost_core) {
            matByName.mat_frost_core.color.set(g);
            setDayEmissive(matByName.mat_frost_core, g, 0.35);
            setNightEmissive(matByName.mat_frost_core, g, 1.65);
        }
        if (matByName.mat_frost_rune_decal) {
            setDayEmissive(matByName.mat_frost_rune_decal, g, 0.40);
            setNightEmissive(matByName.mat_frost_rune_decal, g, 1.55);
        }
    });

    const makeCrystalSpireGeo = (height, rBase, rShoulder, sides = 6, tipFrac = 0.74) => {
        const pairs = [
            [0, 0],
            [rBase * 0.94, 0],
            [rBase, height * 0.14],
            [rShoulder, height * tipFrac],
            [rShoulder * 0.62, height * (tipFrac + (1 - tipFrac) * 0.45)],
            [0, height]
        ];
        const raw = makeLatheProfile(pairs, sides, [1.0, 1.0, 0.92], 18);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.22);
    };

    // 1. Primary Permafrost Boulder Mound (ground-contact y >= 0)
    const baseGroup = animGroup;
    const rockBlobRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.12 * S, 0], r: [0.36 * S, 0.13 * S, 0.34 * S] },
        { op: 'add', pos: [0.18 * S, 0.10 * S, 0.14 * S], r: [0.22 * S, 0.105 * S, 0.20 * S] },
        { op: 'add', pos: [-0.20 * S, 0.11 * S, 0.10 * S], r: [0.21 * S, 0.11 * S, 0.22 * S] },
        { op: 'add', pos: [-0.04 * S, 0.12 * S, -0.20 * S], r: [0.24 * S, 0.12 * S, 0.20 * S] }
    ], { resolution: 20, blend: 0.10 * S, noiseAmp: 0.018 * S, noiseFreq: 4.0, creaseAO: 0.22, seed: 41 });
    rockBlobRaw.computeBoundingBox();
    const rockMinY = rockBlobRaw.boundingBox ? rockBlobRaw.boundingBox.min.y : 0;
    rockBlobRaw.translate(0, -rockMinY, 0);
    const rockBase = markNamedPart(makeMesh('frost_permafrost_base', bakeConvexEdgeHighlight(makeFaceted(rockBlobRaw), 0.12), matBasalt));
    baseGroup.add(rockBase);

    // Secondary peripheral permafrost rocks (grounded y >= 0.01*S, non-overlapping)
    const outcropSpecs = [
        { name: 'frost_rock_outcrop_fl', x: 0.30 * S, z: 0.24 * S, r: 0.115 * S, sy: 0.72, ry: 0.45 },
        { name: 'frost_rock_outcrop_br', x: -0.30 * S, z: -0.22 * S, r: 0.125 * S, sy: 0.80, ry: 1.92 },
        { name: 'frost_rock_outcrop_bl', x: 0.24 * S, z: -0.28 * S, r: 0.105 * S, sy: 0.68, ry: 2.85 }
    ];
    const baseColliderNodes = [rockBase];
    for (const oc of outcropSpecs) {
        const gRaw = makeSmoothBlob(oc.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: oc.sy, scaleZ: 1.05, seed: Math.round(oc.ry * 30) });
        const rockMesh = makeMesh(oc.name, bakeConvexEdgeHighlight(makeFaceted(gRaw), 0.10), matBasalt);
        rockMesh.position.set(oc.x, oc.r * oc.sy * 0.62, oc.z);
        rockMesh.rotation.y = oc.ry;
        baseGroup.add(rockMesh);
        baseColliderNodes.push(rockMesh);
    }

    // Wind-drifted snow pillows nestled into rock pockets
    const snowSpecs = [
        { name: 'frost_snow_drift_f', x: 0.06 * S, y: 0.145 * S, z: 0.26 * S, r: 0.13 * S, sx: 1.35, sy: 0.56, sz: 0.95 },
        { name: 'frost_snow_drift_l', x: 0.26 * S, y: 0.135 * S, z: -0.04 * S, r: 0.12 * S, sx: 1.05, sy: 0.54, sz: 1.25 },
        { name: 'frost_snow_drift_r', x: -0.26 * S, y: 0.140 * S, z: 0.04 * S, r: 0.115 * S, sx: 1.05, sy: 0.58, sz: 1.20 },
        { name: 'frost_snow_drift_b', x: -0.06 * S, y: 0.150 * S, z: -0.25 * S, r: 0.13 * S, sx: 1.30, sy: 0.56, sz: 1.00 }
    ];
    for (const sn of snowSpecs) {
        const snGeo = makeSmoothBlob(sn.r, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: sn.sx, scaleY: sn.sy, scaleZ: sn.sz });
        const snMesh = makeMesh(sn.name, snGeo, matSnow);
        snMesh.position.set(sn.x, sn.y, sn.z);
        baseGroup.add(snMesh);
    }

    // 2. Hero Central Frost Spire + Core Pivot (Energy Core Contract)
    const spireColliderNodes = [];
    const heroPivotY = L.rockTopY - 0.075 * S;
    const heroRotX = 0.055;
    const heroRotZ = -0.085;
    const heroOuter = markNamedPart(makeMesh('frost_spire_hero', makeCrystalSpireGeo(L.heroH, L.rHeroBase, L.rHeroShoulder, 6, 0.72), matCrystalOuter));
    heroOuter.position.set(0, heroPivotY, 0);
    heroOuter.rotation.set(heroRotX, 0.24, heroRotZ);
    baseGroup.add(heroOuter);
    spireColliderNodes.push(heroOuter);

    const corePivot = mountPivotAtLocal('core_pivot', baseGroup, [0, heroPivotY + L.heroH * 0.44, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
    });
    markNamedPart(corePivot);

    // Opaque glowing inner heart crystal seated strictly inside heroOuter (zero Z-sort flicker)
    const innerCoreGeo = makeCrystalSpireGeo(L.heroH * 0.68, L.rHeroBase * 0.48, L.rHeroShoulder * 0.52, 6, 0.70);
    innerCoreGeo.translate(0, -L.heroH * 0.34, 0);
    const innerCore = markNamedPart(makeMesh('frost_core_heart', innerCoreGeo, matCore, false));
    innerCore.rotation.set(heroRotX, 0.24, heroRotZ);
    corePivot.add(innerCore);

    // Hovering crown crystal mote & twin orbiting frost motes (explicitly marked allowFloat)
    const crownShardGeo = makeCrystalSpireGeo(0.11 * S, 0.026 * S, 0.032 * S, 5, 0.58);
    crownShardGeo.translate(0, -0.055 * S, 0);
    const crownShard = markNamedPart(makeMesh('frost_crown_mote', crownShardGeo, matCore, false));
    crownShard.position.set(-Math.sin(heroRotZ) * L.heroH * 0.56, L.heroH * 0.64, Math.sin(heroRotX) * L.heroH * 0.56);
    crownShard.userData.allowFloat = true;
    corePivot.add(crownShard);

    const moteGeo = makeCrystalSpireGeo(0.065 * S, 0.018 * S, 0.022 * S, 5, 0.52);
    moteGeo.translate(0, -0.032 * S, 0);
    for (const [mi, ang, rad, dy] of [[1, 0.6, 0.25 * S, 0.24 * S], [2, 3.8, 0.23 * S, 0.14 * S]]) {
        const mote = makeMesh(`frost_orbit_mote_${mi}`, moteGeo, matCrystalSolid, false);
        mote.position.set(Math.cos(ang) * rad, dy, Math.sin(ang) * rad);
        mote.rotation.set(0.22 * mi, ang, -0.18);
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    // 3. Asymmetric Twin Shoulder Spires (Hero Secondary Massing)
    const shoulderSpecs = [
        { name: 'frost_spire_shoulder_l', x: 0.155 * S, z: -0.045 * S, h: L.heroH * 0.72, rB: 0.102 * S, rS: 0.116 * S, rx: -0.10, ry: 0.85, rz: -0.32 },
        { name: 'frost_spire_shoulder_r', x: -0.145 * S, z: 0.075 * S, h: L.heroH * 0.62, rB: 0.092 * S, rS: 0.104 * S, rx: 0.18, ry: -0.62, rz: 0.30 }
    ];
    for (const sh of shoulderSpecs) {
        const shMesh = markNamedPart(makeMesh(sh.name, makeCrystalSpireGeo(sh.h, sh.rB, sh.rS, 6, 0.73), matCrystalOuter));
        shMesh.position.set(sh.x, heroPivotY + 0.01 * S, sh.z);
        shMesh.rotation.set(sh.rx, sh.ry, sh.rz);
        baseGroup.add(shMesh);
        spireColliderNodes.push(shMesh);

        const shCore = makeMesh(`${sh.name}_core`, makeCrystalSpireGeo(sh.h * 0.64, sh.rB * 0.46, sh.rS * 0.50, 6, 0.70), matCore, false);
        shCore.position.set(sh.x, heroPivotY + 0.05 * S, sh.z);
        shCore.rotation.set(sh.rx, sh.ry, sh.rz);
        baseGroup.add(shCore);
    }

    // 4. Parametric Flanking Crystal Ring (Driven by clusterDensity: 3, 5, or 7)
    const ringStartAng = 0.42;
    for (let i = 0; i < clusterDensity; i++) {
        const ang = ringStartAng + (i / clusterDensity) * Math.PI * 2;
        const rDist = (0.21 + (i % 2) * 0.045) * S;
        const hSpire = L.heroH * (0.38 + ((i * 37) % 10) * 0.026);
        const rB = (0.062 + (i % 2) * 0.014) * S;
        const rS = rB * 1.14;
        const lean = 0.34 + (i % 3) * 0.09;
        const matChoice = i % 2 === 0 ? matCrystalSolid : matCrystalOuter;

        const flank = makeMesh(`frost_spire_flank_${i + 1}`, makeCrystalSpireGeo(hSpire, rB, rS, i % 2 === 0 ? 6 : 5, 0.70), matChoice);
        flank.position.set(Math.cos(ang) * rDist, heroPivotY + 0.02 * S, Math.sin(ang) * rDist);
        flank.rotation.set(Math.sin(ang) * lean, ang + (rand() - 0.5) * 0.25, -Math.cos(ang) * lean);
        baseGroup.add(flank);
        spireColliderNodes.push(flank);
    }

    // 5. Tertiary Rime Crystal Collar Shards (Rich Base Seam & 4-View Silhouette)
    const shardGeo = makeCrystalSpireGeo(0.20 * S, 0.036 * S, 0.044 * S, 5, 0.66);
    for (let j = 0; j < 6; j++) {
        const ang = 0.18 + (j / 6) * Math.PI * 2;
        const rDist = (0.27 + (j % 2) * 0.03) * S;
        const tilt = 0.56 + (j % 2) * 0.12;
        const sc = 0.85 + (j % 3) * 0.18;
        const shard = makeMesh(`frost_rime_shard_${j + 1}`, shardGeo, matCrystalSolid);
        shard.position.set(Math.cos(ang) * rDist, L.rockTopY - 0.05 * S, Math.sin(ang) * rDist);
        shard.rotation.set(Math.sin(ang) * tilt, ang, -Math.cos(ang) * tilt);
        shard.scale.set(sc, sc, sc);
        baseGroup.add(shard);
    }
    shardGeo.dispose();

    // 6. Optional Runic Pedestal, Silver Clamp Brackets & Glowing Rune Tablet (hasRunicPedestal)
    if (hasRunicPedestal) {
        const octOuter = [];
        const octInner = [];
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
            octOuter.push([Math.cos(a) * L.rCollarOuter, Math.sin(a) * L.rCollarOuter]);
            octInner.push([Math.cos(a) * L.rCollarInner, Math.sin(a) * L.rCollarInner]);
        }
        const collarGeo = makeBeveledExtrude(octOuter, L.collarH, 0.014 * S, {
            axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2, holes: [octInner]
        });
        const collarRing = markNamedPart(makeMesh('frost_runic_collar', bakeConvexEdgeHighlight(collarGeo, 0.14), matBasalt));
        collarRing.position.set(0, L.collarH * 0.5 + 0.004 * S, 0);
        baseGroup.add(collarRing);
        baseColliderNodes.push(collarRing);

        // Stepped silver inlay trim ring (stepped cleanly in radius & height to prevent Z-fighting)
        const trimOuter = [];
        const trimInner = [];
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
            trimOuter.push([Math.cos(a) * (L.rCollarOuter - 0.018 * S), Math.sin(a) * (L.rCollarOuter - 0.018 * S)]);
            trimInner.push([Math.cos(a) * (L.rCollarOuter - 0.052 * S), Math.sin(a) * (L.rCollarOuter - 0.052 * S)]);
        }
        const trimGeo = makeBeveledExtrude(trimOuter, 0.024 * S, 0.005 * S, {
            axis: 'y', cornerRadius: 0.015 * S, holes: [trimInner]
        });
        const trimRing = makeMesh('frost_silver_inlay_ring', trimGeo, matSilver);
        trimRing.position.set(0, L.collarH + 0.016 * S, 0);
        baseGroup.add(trimRing);

        // Asymmetric front-right upright runestone tablet + 512px glowing frost-rune decal
        const tabletW = 0.21 * S, tabletH = 0.28 * S, tabletD = 0.075 * S;
        const runeTablet = markNamedPart(makeMesh('frost_rune_tablet', makeRoundedBox(tabletW, tabletH, tabletD, 0.018 * S, 2, 2.4, 0.90), matBasalt));
        runeTablet.position.set(-0.22 * S, L.collarH + tabletH * 0.42, 0.34 * S);
        runeTablet.rotation.set(-0.10, -0.34, 0.04);
        baseGroup.add(runeTablet);
        baseColliderNodes.push(runeTablet);

        mountSurfaceDecal('frost_rune_sigil', runeTablet, matRuneDecal, [tabletW * 0.72, tabletH * 0.72], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: baseGroup
        });

        // 3 Frost-Forged Silver Clamp Brackets + 1.5x Chunky Rivets pinning hero crystal to collar
        const rivetGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        for (let b = 0; b < 3; b++) {
            const ang = 0.65 + b * ((Math.PI * 2) / 3);
            const pOuter = [Math.cos(ang) * (L.rCollarOuter - 0.04 * S), L.collarH + 0.01 * S, Math.sin(ang) * (L.rCollarOuter - 0.04 * S)];
            const pInner = [Math.cos(ang) * (L.rHeroBase * 0.95), L.rockTopY + 0.14 * S, Math.sin(ang) * (L.rHeroBase * 0.95)];
            makeStrutBetween(`frost_clamp_bracket_${b + 1}`, pOuter, pInner, [0.020 * S, 0.015 * S], matSilver, { parent: baseGroup, embed: 0.02 * S });

            const rivA = makeMesh(`frost_clamp_rivet_a_${b + 1}`, rivetGeo, matSilver);
            rivA.position.set(pOuter[0], pOuter[1] + 0.014 * S, pOuter[2]);
            const rivB = makeMesh(`frost_clamp_rivet_b_${b + 1}`, rivetGeo, matSilver);
            rivB.position.set(pInner[0] * 1.06, pInner[1], pInner[2] * 1.06);
            baseGroup.add(rivA, rivB);
        }
        rivetGeo.dispose();

        // Conformal silver frost-band wrapping lower third of hero spire
        const bandGeo = wrapRibbonOnSurface(
            (y, t) => L.rHeroBase + (L.rHeroShoulder - L.rHeroBase) * (0.15 + t * 0.28) + 0.012 * S,
            0.12 * S, 0.34 * S,
            { turns: 1.25, samples: 28, thickness: 0.016 * S, width: 0.036 * S, embed: 0.004 * S, startDeg: 35, profile: 'strap' }
        );
        const heroBand = markNamedPart(makeMesh('frost_hero_rune_band', bandGeo, matSilver));
        heroBand.position.set(0, heroPivotY, 0);
        heroBand.rotation.set(heroRotX, 0.24, heroRotZ);
        baseGroup.add(heroBand);
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('tile_center', baseGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('crystal_apex', baseGroup, [-Math.sin(heroRotZ) * L.heroH, heroPivotY + L.heroH + 0.04 * S, Math.sin(heroRotX) * L.heroH], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(baseColliderNodes, { name: 'col_frost_base', type: 'box', parentNode: baseGroup, layer: 'terrain' });
    addAutoCollider(spireColliderNodes, { name: 'col_frost_spires', type: 'capsule', parentNode: baseGroup, layer: 'prop' });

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