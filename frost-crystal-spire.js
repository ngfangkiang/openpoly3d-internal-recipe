// Asset: frost_crystal_spire | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'frost_crystal_spire',
    name: 'Frost Crystal Spire',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_beacon', 'night_glow', 'equippable_sockets'],
    sceneTags: ['frost', 'crystal', 'spire', 'ice', 'arctic', 'tundra', 'magic', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'permafrost_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.4 },
        clusterCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasRunicRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Spire', values: { colorway: 'glacier_cyan', accentColor: '', spireHeight: 4.8, clusterCount: 5, hasRunicRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Outcrop', values: { colorway: 'glacier_cyan', accentColor: '', spireHeight: 3.6, clusterCount: 3, hasRunicRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Obelisk', values: { colorway: 'permafrost_cobalt', accentColor: '', spireHeight: 6.0, clusterCount: 7, hasRunicRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Beacon', values: { colorway: 'aurora_violet', accentColor: '#00E5FF', spireHeight: 5.2, clusterCount: 6, hasRunicRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Cluster', values: { colorway: 'permafrost_cobalt', accentColor: '#7DF9FF', spireHeight: 4.4, clusterCount: 4, hasRunicRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_arch', 'frozen_rune_altar', 'snow_pine_cluster', 'tundra_watch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'permafrost_cobalt'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.6, 6.0, 4.8);
    const clusterCount = clampInt(options.clusterCount, 3, 7, 5);
    const hasRunicRing = options.hasRunicRing !== undefined ? Boolean(options.hasRunicRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterCount, hasRunicRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: { crystal: '#7FD8F5', veil: '#B6EEFF', rock: '#4B5768', snow: '#EEF6FC', iron: '#5B6A7A', glow: '#00E5FF' },
        aurora_violet: { crystal: '#8B9CF7', veil: '#C7BEFF', rock: '#464C63', snow: '#EDF2FB', iron: '#565A75', glow: '#C46BFF' },
        permafrost_cobalt: { crystal: '#4B8CE8', veil: '#97C8FF', rock: '#3E4B5C', snow: '#E9F3FA', iron: '#4B5E73', glow: '#4DF3FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH1: 0.24 * S,
        plinthH2: 0.20 * S,
        plinthTopY: 0.44 * S,
        rPlinth1: 1.72 * S,
        rPlinth2: 1.42 * S,
        spireBaseY: 0.30 * S,
        spireH: spireHeight * S,
        spireTopY: 0.30 * S + spireHeight * S,
        rSpireBase: 0.62 * S,
        rSpireWaist: 0.46 * S,
        rSpireShoulder: 0.54 * S,
        beaconY: 0.30 * S + spireHeight * 0.72 * S,
        clusterCount,
        hasRunicRing
    });

    const matRock = makeMat('mat_spire_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matSnow = makeMat('mat_spire_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.84, metalness: 0.01, aoMode: 'cool', aoBottom: 0.76
    });
    const matIron = makeMat('mat_spire_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_spire_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16,
        clearcoat: 0.72, clearcoatRoughness: 0.12, hdrClearcoat: 0.90,
        aoMode: 'cool', aoBottom: 0.62, aoTop: 1.05
    });
    const matVeil = makeMat('mat_spire_veil', 'glass_clear', {
        color: pal.veil, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 4, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_spire_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_spire_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#253244', primaryColor: glowHex, accentColor: '#D6F6FF'
        });
        ctx2d.save();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = Math.max(4, w * 0.018);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.68, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.32, h * 0.48);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.5, h * 0.78);
        ctx2d.moveTo(w * 0.36, h * 0.48);
        ctx2d.lineTo(w * 0.64, h * 0.48);
        ctx2d.stroke();
        ctx2d.restore();
    }, {
        width: 512, height: 512, roughness: 0.26, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_crystal) matByName.mat_spire_crystal.color.set(p.crystal);
        if (matByName.mat_spire_veil) matByName.mat_spire_veil.color.set(p.veil);
        if (matByName.mat_spire_rock) matByName.mat_spire_rock.color.set(p.rock);
        if (matByName.mat_spire_snow) matByName.mat_spire_snow.color.set(p.snow);
        if (matByName.mat_spire_iron) matByName.mat_spire_iron.color.set(p.iron);
        if (matByName.mat_spire_core) {
            matByName.mat_spire_core.color.set(g);
            setDayEmissive(matByName.mat_spire_core, g, 0.30);
            setNightEmissive(matByName.mat_spire_core, g, 1.65);
        }
        if (matByName.mat_spire_rune_decal) {
            setDayEmissive(matByName.mat_spire_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_spire_rune_decal, g, 1.15);
        }
    });

    const evalSpireRadiusAtY = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.spireBaseY) / L.spireH));
        if (u <= 0.16) return L.rSpireBase * (1.0 - (u / 0.16) * 0.20);
        if (u <= 0.42) return L.rSpireWaist + ((u - 0.16) / 0.26) * (L.rSpireShoulder - L.rSpireWaist);
        if (u <= 0.72) return L.rSpireShoulder * (1.0 - ((u - 0.42) / 0.30) * 0.34);
        return L.rSpireShoulder * 0.66 * (1.0 - (u - 0.72) / 0.28);
    };

    const makeCrystalGeo = (h, rBase, rShoulder, sides = 6) => {
        const prof = [
            [0, 0],
            [rBase, 0.02 * h],
            [rBase * 0.84, 0.22 * h],
            [rShoulder, 0.48 * h],
            [rShoulder * 0.76, 0.74 * h],
            [rShoulder * 0.22, 0.92 * h],
            [0, h]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(prof, sides, null, 20), true), 0.20);
    };

    // 1. Stepped Permafrost Bedrock Plinth (y >= 0, stepped >= 12mm to avoid Z-fighting)
    const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth1, 0], [L.rPlinth1 * 0.96, L.plinthH1 * 0.72],
        [L.rPlinth1 * 0.88, L.plinthH1], [0, L.plinthH1]
    ], 8, [1.04, 1.0, 0.96], 24), true), 0.14);
    const plinthLower = markNamedPart(makeMesh('spire_bedrock_base', plinth1Geo, matRock));
    animGroup.add(plinthLower);

    const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH1 - 0.02 * S], [L.rPlinth2, L.plinthH1 - 0.02 * S],
        [L.rPlinth2 * 0.93, L.plinthTopY - 0.04 * S],
        [L.rPlinth2 * 0.84, L.plinthTopY], [0, L.plinthTopY]
    ], 7, [0.97, 1.0, 1.04], 24), true), 0.14);
    const plinthUpper = markNamedPart(makeMesh('spire_bedrock_tier', plinth2Geo, matRock));
    plinthUpper.rotation.y = 0.35;
    animGroup.add(plinthUpper);

    // 2. Sculpted Permafrost Boulders & Vinyl Snowdrifts (strictly inside plinth radius)
    const boulderSpecs = [
        { ang: -2.35, r: 0.98 * S, rad: 0.42 * S, sx: 1.25, sy: 0.78, sz: 0.95 },
        { ang: -0.95, r: 1.04 * S, rad: 0.36 * S, sx: 1.10, sy: 0.72, sz: 1.18 },
        { ang: 1.15, r: 1.02 * S, rad: 0.40 * S, sx: 1.22, sy: 0.80, sz: 0.92 },
        { ang: 2.48, r: 0.94 * S, rad: 0.44 * S, sx: 1.16, sy: 0.84, sz: 1.05 },
        { ang: -1.68, r: 0.86 * S, rad: 0.32 * S, sx: 1.05, sy: 0.68, sz: 1.12 }
    ];
    for (const [bi, bs] of boulderSpecs.entries()) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.rad, {
            wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.3, scaleX: bs.sx, scaleY: bs.sy, scaleZ: bs.sz, seed: 31 + bi * 13
        }), true), 0.14);
        const boulder = makeMesh(`permafrost_boulder_${bi + 1}`, bGeo, matRock);
        const by = Math.max(bs.rad * bs.sy * 0.68, L.plinthH1 + 0.08 * S);
        boulder.position.set(Math.cos(bs.ang) * bs.r, by, Math.sin(bs.ang) * bs.r);
        boulder.rotation.set((rand() - 0.5) * 0.14, bs.ang + 0.4, (rand() - 0.5) * 0.14);
        animGroup.add(boulder);
    }

    const snowSpecs = [
        { ang: -2.05, r: 0.92 * S, rad: 0.34 * S, sx: 1.45, sy: 0.46, sz: 1.12 },
        { ang: -0.42, r: 1.05 * S, rad: 0.30 * S, sx: 1.38, sy: 0.42, sz: 1.05 },
        { ang: 1.62, r: 0.96 * S, rad: 0.36 * S, sx: 1.42, sy: 0.48, sz: 1.18 },
        { ang: 2.95, r: 0.88 * S, rad: 0.32 * S, sx: 1.30, sy: 0.44, sz: 1.08 }
    ];
    for (const [si, ss] of snowSpecs.entries()) {
        const sGeo = makeSmoothBlob(ss.rad, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, scaleX: ss.sx, scaleY: ss.sy, scaleZ: ss.sz, seed: 71 + si * 9
        });
        const drift = makeMesh(`snow_drift_${si + 1}`, sGeo, matSnow);
        drift.position.set(Math.cos(ss.ang) * ss.r, L.plinthTopY + ss.rad * ss.sy * 0.25, Math.sin(ss.ang) * ss.r);
        drift.rotation.y = ss.ang;
        animGroup.add(drift);
    }

    // 3. Hero Central Frost Crystal Spire + Refractive Frost Veil + Glowing Heart Veins
    const mainSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpireBase, 0.02 * L.spireH],
        [L.rSpireWaist, 0.16 * L.spireH],
        [L.rSpireShoulder, 0.42 * L.spireH],
        [L.rSpireShoulder * 0.66, 0.72 * L.spireH],
        [L.rSpireShoulder * 0.22, 0.91 * L.spireH],
        [0, L.spireH]
    ], 6, null, 18), true), 0.24);
    const mainSpire = markNamedPart(makeMesh('frost_central_spire', mainSpireGeo, matCrystal));
    mainSpire.position.set(0, L.spireBaseY, 0);
    animGroup.add(mainSpire);

    const veilH = L.spireH * 0.46;
    const veilGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpireShoulder * 0.94, 0.12 * veilH],
        [L.rSpireShoulder * 0.80, 0.56 * veilH],
        [L.rSpireShoulder * 0.28, 0.88 * veilH],
        [0, veilH]
    ], 6, null, 18), true);
    const spireVeil = markNamedPart(makeMesh('frost_prism_veil', veilGeo, matVeil, false));
    spireVeil.position.set(0, L.spireBaseY + L.spireH * 0.52, 0);
    spireVeil.rotation.y = Math.PI / 6;
    animGroup.add(spireVeil);

    const veinGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.068 * S, 0.18 * L.spireH], [0.054 * S, 0.44 * L.spireH], [0, 0.62 * L.spireH]
    ], 4, null, 18), true), 0.18);
    for (let vi = 0; vi < 3; vi++) {
        const ang = (vi * 2 * Math.PI) / 3 + Math.PI / 6;
        const rV = evalSpireRadiusAtY(L.spireBaseY + L.spireH * 0.36) * 0.82;
        const vein = makeMesh(`spire_heart_vein_${vi + 1}`, veinGeo, matGlow, false);
        vein.position.set(Math.cos(ang) * rV, L.spireBaseY + L.spireH * 0.14, Math.sin(ang) * rV);
        vein.rotation.y = -ang;
        animGroup.add(vein);
    }
    veinGeo.dispose();

    // 4. Twin Shoulder Buttress Shards & Rear Sculpted Frost Arch Rib (back_34 + top_down hero massing)
    const buttressSpecs = [
        { name: 'spire_buttress_l', ang: 0.62, r: 0.44 * S, h: L.spireH * 0.58, rB: 0.28 * S, rS: 0.24 * S, tilt: 0.20 },
        { name: 'spire_buttress_r', ang: -2.42, r: 0.46 * S, h: L.spireH * 0.50, rB: 0.26 * S, rS: 0.22 * S, tilt: 0.24 }
    ];
    for (const bs of buttressSpecs) {
        const bMesh = markNamedPart(makeMesh(bs.name, makeCrystalGeo(bs.h, bs.rB, bs.rS, 6), matCrystal));
        bMesh.position.set(Math.cos(bs.ang) * bs.r, L.spireBaseY + 0.04 * S, Math.sin(bs.ang) * bs.r);
        bMesh.rotation.order = 'YXZ';
        bMesh.rotation.y = Math.atan2(Math.cos(bs.ang), Math.sin(bs.ang));
        bMesh.rotation.x = bs.tilt;
        animGroup.add(bMesh);
    }

    const rearArchGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.36 * S, 0.30 * S, -0.58 * S], b: [-0.14 * S, 1.42 * S, -0.62 * S], r: [0.22 * S, 0.15 * S] },
        { op: 'add', a: [-0.14 * S, 1.42 * S, -0.62 * S], b: [0.28 * S, 0.88 * S, -0.52 * S], r: [0.15 * S, 0.18 * S] },
        { op: 'add', a: [0.28 * S, 0.88 * S, -0.52 * S], b: [0.42 * S, 0.28 * S, -0.48 * S], r: [0.18 * S, 0.24 * S] },
        { op: 'sub', pos: [0.02 * S, 0.56 * S, -0.56 * S], r: 0.24 * S }
    ], { resolution: 16, blend: 0.12, noiseAmp: 0.02, noiseFreq: 3.4, seed: 42 }), true), 0.16);
    const rearFrostArch = markNamedPart(makeMesh('rear_frost_arch', rearArchGeo, matRock));
    animGroup.add(rearFrostArch);

    // 5. Satellite Crystal Cluster (clusterCount: 3..7, non-overlapping footprints clear of front-right rune stele)
    const shardAngles = [1.45, 2.25, -2.92, -1.52, -0.62, 0.12, -2.05];
    const shardHeights = [0.46, 0.34, 0.42, 0.52, 0.30, 0.38, 0.28];
    const shardTilts = [0.34, 0.44, 0.38, 0.28, 0.48, 0.40, 0.52];
    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.12 * S, 0.04 * S], [0.09 * S, 0.20 * S], [0, 0.34 * S]
    ], 5, null, 20), true), 0.16);

    for (let i = 0; i < L.clusterCount; i++) {
        const ang = shardAngles[i % shardAngles.length];
        const rOrb = (0.72 + (i % 3) * 0.12) * S;
        const shH = L.spireH * shardHeights[i % shardHeights.length];
        const rB = (0.18 + (i % 2) * 0.05) * S;
        const rS = rB * 0.88;
        const shard = markNamedPart(makeMesh(`frost_shard_${i + 1}`, makeCrystalGeo(shH, rB, rS, 6), matCrystal));
        shard.position.set(Math.cos(ang) * rOrb, L.plinthH1 + 0.06 * S, Math.sin(ang) * rOrb);
        shard.rotation.order = 'YXZ';
        shard.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
        shard.rotation.x = shardTilts[i % shardTilts.length];
        animGroup.add(shard);

        if (i < 3) {
            const chip = makeMesh(`frost_chip_${i + 1}`, chipGeo, matSnow);
            const cAng = ang + 0.26;
            chip.position.set(Math.cos(cAng) * (rOrb + 0.16 * S), L.plinthTopY - 0.04 * S, Math.sin(cAng) * (rOrb + 0.16 * S));
            chip.rotation.set(0.32, cAng, 0.18);
            animGroup.add(chip);
        }
    }
    chipGeo.dispose();

    // 6. Optional Runic Containment Ring, Front-Right Rune Stele & Levitating Crown Shards
    let beaconPivot = null;
    if (L.hasRunicRing) {
        const bandY0 = L.spireBaseY + L.spireH * 0.20;
        const bandY1 = L.spireBaseY + L.spireH * 0.56;
        const ribbonGeo = bakeConvexEdgeHighlight(wrapRibbonOnSurface(evalSpireRadiusAtY, bandY0, bandY1, {
            turns: 1.35, samples: 30, thickness: 0.048 * S, width: 0.12 * S, embed: 0.014 * S, startDeg: 20, profile: 'strap'
        }), 0.18);
        const runeRibbon = markNamedPart(makeMesh('frost_iron_ribbon', ribbonGeo, matIron));
        animGroup.add(runeRibbon);

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.08 * S, 0.02 * S, 2, 2.4), 0.18);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.05 * S], [0.045 * S, 0], [0, 0.05 * S]
        ], 6, null, 20), true), 0.20);
        for (let ci = 0; ci < 4; ci++) {
            const t = 0.15 + ci * 0.23;
            const cy = bandY0 + t * (bandY1 - bandY0);
            const cAng = (20 * Math.PI) / 180 + t * 1.35 * Math.PI * 2;
            const rC = evalSpireRadiusAtY(cy) + 0.04 * S;
            const clasp = makeMesh(`ribbon_clasp_${ci + 1}`, claspGeo, matIron);
            clasp.position.set(Math.cos(cAng) * rC, cy, Math.sin(cAng) * rC);
            clasp.rotation.y = Math.atan2(Math.cos(cAng), Math.sin(cAng));
            const gem = makeMesh(`ribbon_gem_${ci + 1}`, gemGeo, matGlow, false);
            gem.position.set(Math.cos(cAng) * (rC + 0.045 * S), cy, Math.sin(cAng) * (rC + 0.045 * S));
            gem.rotation.y = clasp.rotation.y;
            animGroup.add(clasp, gem);
        }
        claspGeo.dispose();
        gemGeo.dispose();

        // Asymmetric Front-Right Runic Stele (clamped strictly inside plinth)
        const steleX = 0.72 * S, steleZ = 0.76 * S;
        const steleH = 1.06 * S;
        const steleBase = markNamedPart(makeMesh('arctic_rune_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, steleH, 0.24 * S, 0.04 * S, 2, 2.4, 0.90), 0.14), matRock));
        steleBase.position.set(steleX, L.plinthTopY + steleH * 0.5 - 0.04 * S, steleZ);
        steleBase.rotation.y = 0.42;
        animGroup.add(steleBase);

        const runeFrame = makeMesh('arctic_rune_frame', makeRecessedPanel(0.42 * S, 0.62 * S, 0.09 * S, 0.05 * S, 0.04 * S, 0.012 * S), matIron);
        const steleCos = Math.cos(0.42), steleSin = Math.sin(0.42);
        runeFrame.position.set(steleX + steleSin * 0.13 * S, L.plinthTopY + steleH * 0.52, steleZ + steleCos * 0.13 * S);
        runeFrame.rotation.y = 0.42;
        animGroup.add(runeFrame);

        mountSurfaceDecal('spire_rune_glyph', runeFrame, matRuneDecal, [0.30 * S, 0.48 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
        });

        makeStrutBetween('stele_anchor_brace', [steleX - steleSin * 0.10 * S, L.plinthTopY + 0.44 * S, steleZ - steleCos * 0.10 * S],
            [0.32 * S, L.spireBaseY + 0.62 * S, 0.34 * S], 0.036 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        // Levitating Crown Shards on zeroed beacon_core pivot
        beaconPivot = mountPivotAtLocal('beacon_core', animGroup, [0, L.beaconY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.6 }
        });

        const orbShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.26 * S], [0.09 * S, -0.04 * S], [0.07 * S, 0.10 * S], [0, 0.34 * S]
        ], 6, null, 20), true), 0.22);
        const haloRingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0.64 * S, -0.025 * S], [0.72 * S, 0], [0.64 * S, 0.025 * S], [0.58 * S, 0], [0.64 * S, -0.025 * S]
        ], 12, null, 20), true), 0.16);

        const crownHalo = markNamedPart(makeMesh('beacon_frost_halo', haloRingGeo, matIron, false));
        crownHalo.userData.allowFloat = true;
        beaconPivot.add(crownHalo);

        for (let fi = 0; fi < 3; fi++) {
            const fAng = (fi * 2 * Math.PI) / 3 + 0.3;
            const rF = 0.78 * S;
            const fShard = makeMesh(`orbit_shard_${fi + 1}`, orbShardGeo, fi === 0 ? matGlow : matCrystal, false);
            fShard.position.set(Math.cos(fAng) * rF, (fi - 1) * 0.14 * S, Math.sin(fAng) * rF);
            fShard.rotation.set(0.18, -fAng, 0.14);
            fShard.userData.allowFloat = true;
            beaconPivot.add(fShard);
        }
        orbShardGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth1 * 0.72], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.spireTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('beacon_fx', beaconPivot || animGroup, [0, beaconPivot ? 0 : L.beaconY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_spire_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthTopY * 0.55, 0], halfExtents: [L.rPlinth1 * 0.92, L.plinthTopY * 0.55, L.rPlinth1 * 0.92],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_spire_column', type: 'capsule', parentNode: animGroup,
        center: [0, L.spireBaseY + L.spireH * 0.5, 0], radius: L.rSpireBase * 0.95, height: L.spireH, axis: 'y',
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}