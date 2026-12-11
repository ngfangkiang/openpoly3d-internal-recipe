// Asset: phoenix_defense_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: Tapered bastion plinth, 360-deg Phoenix yaw/pitch/recoil turret, tiered plumage wings, spinning solar core

export const meta = {
    id: 'phoenix_defense_tower',
    name: 'Phoenix Defense Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotating_head', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'turret', 'phoenix', 'fire', 'fantasy', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_crimson', options: ['solar_crimson', 'obsidian_ember', 'imperial_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.2, step: 0.3 },
        wingSpanTier: { type: 'select', group: 'structure', default: 'spread', options: ['folded', 'spread', 'ascendant'] },
        hasSideBrazierAndCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Solar Crimson Spire',
            values: { colorway: 'solar_crimson', accentColor: '', towerHeight: 4.2, wingSpanTier: 'spread', hasSideBrazierAndCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Turret',
            values: { colorway: 'solar_crimson', accentColor: '', towerHeight: 3.4, wingSpanTier: 'folded', hasSideBrazierAndCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ascendant Obsidian Citadel',
            values: { colorway: 'obsidian_ember', accentColor: '#FF6B1A', towerHeight: 5.2, wingSpanTier: 'ascendant', hasSideBrazierAndCrest: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nightfall Solar Beacon',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', towerHeight: 4.5, wingSpanTier: 'ascendant', hasSideBrazierAndCrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Imperial Jade Watchtower',
            values: { colorway: 'imperial_jade', accentColor: '#00E5FF', towerHeight: 3.9, wingSpanTier: 'folded', hasSideBrazierAndCrest: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ember_mortar_tower', 'phoenix_fireball_orb', 'bastion_stone_wall_2m', 'sunfire_crystal_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeFeatherGeo, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_crimson', 'obsidian_ember', 'imperial_jade'], 'solar_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.4, 5.2, 4.2);
    const wingSpanTier = pick(options.wingSpanTier, ['folded', 'spread', 'ascendant'], 'spread');
    const hasSideBrazierAndCrest = options.hasSideBrazierAndCrest !== undefined ? Boolean(options.hasSideBrazierAndCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, wingSpanTier, hasSideBrazierAndCrest, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        solar_crimson: { stone: '#68707C', trim: '#B8343E', iron: '#363C46', brass: '#D8A246', banner: '#9E2A36', glow: '#FF9E2C' },
        obsidian_ember: { stone: '#3E434D', trim: '#8F2929', iron: '#2A2E36', brass: '#E09B3E', banner: '#5E2228', glow: '#FF6B1A' },
        imperial_jade: { stone: '#6C7578', trim: '#2E7D62', iron: '#353F45', brass: '#DEC06A', banner: '#235E4B', glow: '#38E8C6' }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.82, 0.90, 0.86);
    const plinthH = 0.34 * S;
    const stepH = 0.28 * S;
    const shaftBotY = plinthH + stepH - 0.04 * S;
    const crownH = 0.44 * S;
    const slewH = 0.22 * S;
    const turretHeadH = 1.18 * S;
    const shaftH = Math.max(1.45 * S, towerHeight * S - plinthH - stepH - crownH - slewH - turretHeadH);
    const crownBaseY = shaftBotY + shaftH - 0.04 * S;
    const slewBaseY = crownBaseY + crownH - 0.02 * S;
    const yawPivotY = slewBaseY + slewH;

    const L = strictLayout({
        S,
        wallTaper,
        plinthW: 3.30 * S, plinthH, plinthD: 3.30 * S,
        stepW: 2.64 * S, stepH, stepD: 2.64 * S,
        shaftBotY,
        shaftW: 2.04 * S, shaftH, shaftD: 2.04 * S,
        crownBaseY, crownH,
        rCrownBot: 1.06 * S, rCrownTop: 1.24 * S,
        slewBaseY, slewH,
        rSlewOuter: 1.04 * S, rSlewInner: 0.90 * S,
        yawPivotY,
        deckR: 0.96 * S, deckH: 0.20 * S,
        pitchLocalY: 0.56 * S, pitchLocalZ: 0.14 * S,
        recoilLocalZ: 0.44 * S,
        barrelLen: 1.18 * S,
        rBarrelBase: 0.22 * S, rBarrelTip: 0.16 * S,
        coreLocalY: 0.96 * S, coreLocalZ: -0.26 * S,
        rCore: 0.24 * S,
        muzzleTipZ: 1.20 * S,
        hasSideBrazierAndCrest: hasSideBrazierAndCrest ? 1 : 0,
        wingTierIndex: wingSpanTier === 'folded' ? 0 : (wingSpanTier === 'spread' ? 1 : 2)
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.08, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matIronSpin = makeMat('mat_tower_iron_spin', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrassSpin = makeMat('mat_tower_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_tower_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    const plaqueMat = makeCanvasDecal('mat_phoenix_plaque', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B2226';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.54);
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.arc(0, -h * 0.04, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.brass;
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(0, h * 0.05);
            ctx2d.quadraticCurveTo(sgn * w * 0.22, -h * 0.26, sgn * w * 0.36, -h * 0.10);
            ctx2d.quadraticCurveTo(sgn * w * 0.26, h * 0.14, sgn * w * 0.06, h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(0, -h * 0.30);
        ctx2d.lineTo(w * 0.07, -h * 0.10);
        ctx2d.lineTo(0, h * 0.26);
        ctx2d.lineTo(-w * 0.07, -h * 0.10);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_iron_spin) matByName.mat_tower_iron_spin.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_brass_spin) matByName.mat_tower_brass_spin.color.set(p.brass);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_core) {
            matByName.mat_tower_core.color.set(g);
            setDayEmissive(matByName.mat_tower_core, g, 0.48);
            setNightEmissive(matByName.mat_tower_core, g, 1.85);
        }
    });

    // ---- 1. STATIC BASTION BASE & TAPERED TOWER SHAFT ----
    const baseGroup = animGroup;
    const baseColliders = [];

    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);
    baseColliders.push(plinth);

    const stepPlinth = markNamedPart(makeMesh('tower_step_plinth', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.10 * S, 2, 2.40, 0.94), matStone));
    stepPlinth.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, 0);
    baseGroup.add(stepPlinth);
    baseColliders.push(stepPlinth);

    const shaftMesh = markNamedPart(makeMesh('tower_bastion_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.14 * S, 2, 2.35, L.wallTaper), matStone));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    baseGroup.add(shaftMesh);
    baseColliders.push(shaftMesh);

    // 4 Corner Buttresses + Brass Rivets
    const buttressPts = [[-0.24 * S, 0], [0.34 * S, 0], [0.22 * S, 0.54 * S], [0.04 * S, 1.08 * S], [-0.24 * S, 1.08 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.30 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    const rivetGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.03 * S, 0.05 * S], [0, 0.055 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rDist = L.shaftW * 0.58;
        const bMesh = makeMesh(`tower_buttress_${i + 1}`, buttressGeo, matStone);
        bMesh.position.set(Math.sin(ang) * rDist, L.plinthH + L.stepH - 0.06 * S, Math.cos(ang) * rDist);
        bMesh.rotation.y = ang;
        baseGroup.add(bMesh);
        const rCap = makeMesh(`tower_buttress_cap_${i + 1}`, makeRoundedBox(0.34 * S, 0.10 * S, 0.34 * S, 0.03 * S, 1, 2.5), matBrass);
        rCap.position.set(Math.sin(ang) * (rDist - 0.06 * S), L.plinthH + L.stepH + 1.02 * S, Math.cos(ang) * (rDist - 0.06 * S));
        rCap.rotation.y = ang;
        baseGroup.add(rCap);
        const riv = makeMesh(`tower_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.sin(ang) * (L.plinthW * 0.58), L.plinthH - 0.01 * S, Math.cos(ang) * (L.plinthD * 0.58));
        baseGroup.add(riv);
    }
    buttressGeo.dispose();

    // Mid & Upper Masonry Brass/Crimson Trim Bands (strictly proud of tapered shaft)
    for (const [bi, frac, hBand, matBand] of [[1, 0.38, 0.16 * S, matTrim], [2, 0.78, 0.18 * S, matBrass]]) {
        const yBand = L.shaftBotY + L.shaftH * frac;
        const tScale = 1 - (1 - L.wallTaper) * frac;
        const wBand = L.shaftW * tScale + 0.14 * S;
        const dBand = L.shaftD * tScale + 0.14 * S;
        const band = makeMesh(`tower_shaft_band_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(wBand, hBand, dBand, 0.04 * S, 2, 2.4)), matBand);
        band.position.set(0, yBand, 0);
        baseGroup.add(band);
    }

    // Front Recessed Hatch + Phoenix Emblem Plaque (+Z, proud of tapered shaft wall)
    const hatchH = 0.88 * S, hatchW = 0.78 * S, hatchD = 0.22 * S, hatchRecess = 0.10 * S;
    const hatchBotY = L.shaftBotY + 0.14 * S;
    const hatchCenterY = hatchBotY + hatchH * 0.5;
    const zWallAtHatchBot = L.shaftD * 0.5 * (1 - (1 - L.wallTaper) * ((hatchBotY - L.shaftBotY) / L.shaftH));
    const hatchCenterZ = zWallAtHatchBot + 0.015 * S + hatchRecess;
    const frontHatch = markNamedPart(makeMesh('tower_front_hatch', makeRecessedPanel(hatchW, hatchH, hatchD, 0.09 * S, hatchRecess, 0.02 * S), matIron));
    frontHatch.position.set(0, hatchCenterY, hatchCenterZ);
    baseGroup.add(frontHatch);
    mountSurfaceDecal('tower_phoenix_plaque', frontHatch, plaqueMat, [0.54 * S, 0.54 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: baseGroup
    });

    // Rear Armored Furnace Vent Bay (-Z, back_34 focal detail)
    const rearVent = markNamedPart(makeMesh('tower_rear_vent_bay', makeRecessedPanel(0.84 * S, 0.78 * S, 0.22 * S, 0.09 * S, 0.10 * S, 0.02 * S, { face: '-z' }), matIron));
    rearVent.position.set(0, hatchCenterY + 0.08 * S, -(zWallAtHatchBot + 0.015 * S + 0.10 * S));
    baseGroup.add(rearVent);
    const ventGlow = makeMesh('tower_rear_vent_glow', makeRoundedBox(0.56 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5), matCore, false);
    ventGlow.position.set(0, hatchCenterY + 0.08 * S, -(zWallAtHatchBot + 0.04 * S));
    baseGroup.add(ventGlow);
    for (let v = 0; v < 3; v++) {
        const louver = makeMesh(`tower_rear_louver_${v + 1}`, makeRoundedBox(0.62 * S, 0.06 * S, 0.10 * S, 0.015 * S, 1, 2.5), matBrass);
        louver.position.set(0, hatchCenterY - 0.08 * S + v * 0.16 * S, -(zWallAtHatchBot + 0.10 * S));
        louver.rotation.x = 0.25;
        baseGroup.add(louver);
    }

    // Upper Flared Battlement Crown & Machined Slew Gear Ring
    const crownPairs = [
        [0, 0], [L.rCrownBot, 0], [L.rCrownBot + 0.06 * S, L.crownH * 0.28],
        [L.rCrownTop, L.crownH * 0.65], [L.rCrownTop, L.crownH * 0.90],
        [L.rCrownTop - 0.08 * S, L.crownH], [0, L.crownH]
    ];
    const crownMesh = markNamedPart(makeMesh('tower_battlement_crown', makeLatheProfile(crownPairs, 16, null, 40), matStone));
    crownMesh.position.set(0, L.crownBaseY, 0);
    baseGroup.add(crownMesh);
    baseColliders.push(crownMesh);

    const crownTrimPairs = [
        [0, 0], [L.rCrownTop + 0.05 * S, 0], [L.rCrownTop + 0.05 * S, 0.10 * S],
        [L.rCrownTop - 0.02 * S, 0.13 * S], [0, 0.13 * S]
    ];
    const crownTrim = makeMesh('tower_crown_brass_collar', makeLatheProfile(crownTrimPairs, 16, null, 38), matBrass);
    crownTrim.position.set(0, L.crownBaseY + L.crownH * 0.72, 0);
    baseGroup.add(crownTrim);

    // 8 Battlement Merlons around crown rim (strictly below yawPivotY)
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    for (let m = 0; m < 8; m++) {
        const ang = (m / 8) * Math.PI * 2 + Math.PI / 8;
        const merlon = makeMesh(`tower_crown_merlon_${m + 1}`, merlonGeo, matTrim);
        merlon.position.set(Math.sin(ang) * (L.rCrownTop - 0.10 * S), L.crownBaseY + L.crownH - 0.04 * S, Math.cos(ang) * (L.rCrownTop - 0.10 * S));
        merlon.rotation.y = ang;
        baseGroup.add(merlon);
    }
    merlonGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(24, L.rSlewOuter, L.rSlewInner, 0.48), L.slewH, 0.02 * S, { axis: 'y', cornerRadius: 0.015 * S });
    const slewGear = markNamedPart(makeMesh('tower_slew_gear_ring', slewGearGeo, matIronSpin));
    slewGear.position.set(0, L.slewBaseY + L.slewH * 0.5, 0);
    baseGroup.add(slewGear);

    // ---- 2. HERO ASYMMETRIC BASE ACCENTS (Clamped inside plinth & strictly below yawPivotY) ----
    if (hasSideBrazierAndCrest) {
        const brazX = L.plinthW * 0.36;
        const brazZ = L.plinthD * 0.34;
        const brazPairs = [
            [0, 0], [0.28 * S, 0], [0.24 * S, 0.14 * S], [0.16 * S, 0.56 * S],
            [0.34 * S, 0.76 * S], [0.36 * S, 0.88 * S], [0.28 * S, 0.88 * S], [0.18 * S, 0.74 * S], [0, 0.74 * S]
        ];
        const brazier = markNamedPart(makeMesh('tower_side_brazier', makeLatheProfile(brazPairs, 12, null, 38), matIron));
        brazier.position.set(brazX, L.plinthH - 0.02 * S, brazZ);
        baseGroup.add(brazier);

        const brazRim = makeMesh('tower_brazier_brass_rim', makeLatheProfile([[0, 0], [0.38 * S, 0], [0.38 * S, 0.06 * S], [0.32 * S, 0.06 * S], [0, 0.04 * S]], 12), matBrass);
        brazRim.position.set(brazX, L.plinthH + 0.80 * S, brazZ);
        baseGroup.add(brazRim);

        const coalMound = makeMesh('tower_brazier_embers', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05 }), matCore, false);
        coalMound.position.set(brazX, L.plinthH + 0.82 * S, brazZ);
        baseGroup.add(coalMound);

        const conduitPts = [
            [brazX - 0.08 * S, L.plinthH + 0.44 * S, brazZ - 0.08 * S],
            [brazX - 0.28 * S, L.plinthH + 0.48 * S, brazZ - 0.28 * S],
            [L.shaftW * 0.44, L.plinthH + 0.72 * S, L.shaftD * 0.36]
        ];
        const conduit = makeMesh('tower_ember_conduit', makeTaperedTube(conduitPts, [0.055 * S, 0.055 * S, 0.065 * S], 10, 8), matBrass);
        baseGroup.add(conduit);

        // Opposite-side Tactical Signal Banner Pylon (strictly below yawPivotY - 0.20*S)
        const banX = -L.plinthW * 0.37;
        const banZ = -L.plinthD * 0.26;
        const banSocket = makeMesh('tower_banner_socket', makeRoundedBox(0.42 * S, 0.28 * S, 0.42 * S, 0.04 * S, 1, 2.5), matStone);
        banSocket.position.set(banX, L.plinthH + 0.12 * S, banZ);
        baseGroup.add(banSocket);

        const poleTopY = Math.min(L.yawPivotY - 0.28 * S, L.plinthH + 1.88 * S);
        makeStrutBetween('tower_banner_pole', [banX, L.plinthH + 0.18 * S, banZ], [banX, poleTopY, banZ], 0.042 * S, matIron, { parent: baseGroup, embed: 0.03 * S });
        makeStrutBetween('tower_banner_crossbar', [banX, poleTopY - 0.10 * S, banZ - 0.26 * S], [banX, poleTopY - 0.10 * S, banZ + 0.26 * S], 0.028 * S, matBrass, { parent: baseGroup, embed: 0.02 * S });
        const poleFinial = makeMesh('tower_banner_finial', makeFaceted(makeLatheProfile([[0, 0], [0.08 * S, 0.08 * S], [0, 0.20 * S]], 6)), matBrass);
        poleFinial.position.set(banX, poleTopY - 0.02 * S, banZ);
        baseGroup.add(poleFinial);

        const bannerSheet = markNamedPart(makeMesh('tower_banner_cloth', makeSubdividedSheet(0.44 * S, 0.92 * S, 0.024 * S, {
            segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.68, curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        }), matBanner));
        bannerSheet.position.set(banX, poleTopY - 0.12 * S, banZ);
        bannerSheet.rotation.y = -Math.PI * 0.5;
        baseGroup.add(bannerSheet);
    }

    // ---- 3. ROTATING PHOENIX TURRET RIG (rotary_mechanism) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckPairs = [
        [0, 0], [L.deckR, 0], [L.deckR, L.deckH * 0.65], [L.deckR - 0.08 * S, L.deckH], [0, L.deckH]
    ];
    const turntableDeck = markNamedPart(makeMesh('turret_deck', makeLatheProfile(deckPairs, 16, null, 40), matIronSpin));
    turntableDeck.position.set(0, -0.02 * S, 0);
    turretYawPivot.add(turntableDeck);

    const deckRing = makeMesh('turret_deck_brass_ring', makeLatheProfile([[0, 0], [L.deckR + 0.04 * S, 0], [L.deckR + 0.04 * S, 0.07 * S], [L.deckR - 0.04 * S, 0.09 * S], [0, 0.09 * S]], 16), matBrassSpin);
    deckRing.position.set(0, L.deckH * 0.45, 0);
    turretYawPivot.add(deckRing);

    // Twin Sculpted Trunnion Cheek Shields cradling barrel_pitch_pivot
    const cheekPts = [[-0.56 * S, 0], [0.54 * S, 0], [0.64 * S, 0.34 * S], [0.42 * S, 0.72 * S], [-0.14 * S, 0.80 * S], [-0.58 * S, 0.48 * S]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.16 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.05 * S }));
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`turret_trunnion_cheek_${side}`, cheekGeo, matTrim);
        cheek.position.set(sgn * 0.46 * S, L.deckH - 0.04 * S, 0);
        turretYawPivot.add(cheek);

        const trunCap = makeMesh(`turret_trunnion_cap_${side}`, rivetGeo, matBrass);
        trunCap.position.set(sgn * 0.55 * S, L.pitchLocalY, L.pitchLocalZ);
        trunCap.rotation.z = -sgn * Math.PI * 0.5;
        turretYawPivot.add(trunCap);
    }
    cheekGeo.dispose();

    // Sculpted Phoenix Wings mounted on turret_yaw_pivot (structure knob: wingSpanTier)
    const wingCount = wingSpanTier === 'folded' ? 3 : (wingSpanTier === 'spread' ? 5 : 7);
    const wingSpreadAngle = wingSpanTier === 'folded' ? 0.32 : (wingSpanTier === 'spread' ? 0.72 : 0.96);
    const wingBaseLen = (wingSpanTier === 'folded' ? 0.92 : (wingSpanTier === 'spread' ? 1.38 : 1.72)) * S;

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const shoulderMount = makeMesh(`phoenix_wing_shoulder_${side}`, makeRoundedBox(0.24 * S, 0.28 * S, 0.42 * S, 0.05 * S, 1, 2.4), matBrass);
        shoulderMount.position.set(sgn * 0.56 * S, L.deckH + 0.44 * S, -0.10 * S);
        turretYawPivot.add(shoulderMount);

        for (let f = 0; f < wingCount; f++) {
            const frac = wingCount > 1 ? f / (wingCount - 1) : 0.5;
            const fLen = wingBaseLen * (0.64 + 0.44 * Math.sin(frac * Math.PI * 0.72 + 0.28));
            const fW = (0.22 + 0.05 * (1 - frac)) * S;
            const fThick = 0.055 * S;
            const fGeo = makeFeatherGeo(fLen, fW, fThick, {
                side, style: 'plume_phoenix', droop: 0.07 + frac * 0.05, curveX: sgn * 0.04, segL: 5, ringPts: 6
            });
            const fMat = (f % 2 === 0) ? matBrass : matTrim;
            const fMesh = makeMesh(`phoenix_wing_feather_${side}_${f + 1}`, fGeo, fMat);
            fMesh.position.set(sgn * (0.58 * S + frac * 0.06 * S), L.deckH + 0.46 * S + frac * 0.14 * S, -0.06 * S - frac * 0.16 * S);
            const yawAng = sgn * (Math.PI * 0.5 + wingSpreadAngle * (0.35 + frac * 0.65));
            const pitchUp = -(0.24 + (1 - frac) * 0.48 + (wingSpanTier === 'ascendant' ? 0.18 : 0));
            fMesh.rotation.set(pitchUp, yawAng, sgn * (0.14 - frac * 0.22), 'YXZ');
            turretYawPivot.add(fMesh);
            fGeo.dispose();

            if (wingSpanTier === 'ascendant' && f < 3) {
                const emberTip = makeMesh(`phoenix_wing_ember_${side}_${f + 1}`, makeFeatherGeo(fLen * 0.36, fW * 0.68, fThick * 0.85, {
                    side, style: 'plume_phoenix', droop: 0.04, segL: 4, ringPts: 6
                }), matCore, false);
                emberTip.position.copy(fMesh.position);
                emberTip.position.y += 0.08 * S;
                emberTip.rotation.copy(fMesh.rotation);
                turretYawPivot.add(emberTip);
            }
        }
    }

    // Rear Phoenix Tail Plume Counterweight (-Z, back_34 & top_down focal)
    const tailCount = wingSpanTier === 'ascendant' ? 5 : 3;
    const tailSocket = makeMesh('phoenix_tail_socket', makeRoundedBox(0.56 * S, 0.24 * S, 0.30 * S, 0.05 * S, 1, 2.4), matBrass);
    tailSocket.position.set(0, L.deckH + 0.24 * S, -0.62 * S);
    turretYawPivot.add(tailSocket);
    for (let t = 0; t < tailCount; t++) {
        const u = tailCount > 1 ? (t / (tailCount - 1)) * 2 - 1 : 0;
        const tLen = (1.02 - Math.abs(u) * 0.26) * S;
        const tGeo = makeFeatherGeo(tLen, 0.22 * S, 0.05 * S, { style: 'plume_phoenix', droop: -0.08, segL: 5, ringPts: 6 });
        const tMesh = makeMesh(`phoenix_tail_plume_${t + 1}`, tGeo, (t === Math.floor(tailCount / 2)) ? matBrass : matTrim);
        tMesh.position.set(u * 0.18 * S, L.deckH + 0.26 * S, -0.68 * S);
        tMesh.rotation.set(-0.46 + Math.abs(u) * 0.14, Math.PI + u * 0.34, 0, 'YXZ');
        turretYawPivot.add(tMesh);
        tGeo.dispose();
    }

    // Spinning Solar Phoenix Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.coreLocalY, L.coreLocalZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.9 }
    }));
    const coreGemGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.35], [L.rCore * 0.85, -L.rCore * 0.18], [L.rCore, 0.04 * S], [L.rCore * 0.58, L.rCore * 0.72], [0, L.rCore * 1.45]
    ], 6));
    const coreGem = makeMesh('phoenix_solar_core', coreGemGeo, matCore, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    const gyroRingGeo = makeBeveledExtrude(makeCogPoints(12, L.rCore * 1.52, L.rCore * 1.36, 0.45), 0.055 * S, 0.012 * S, {
        axis: 'y', cornerRadius: 0.01 * S,
        holes: [Array.from({ length: 16 }, (_, k) => {
            const a = (k / 16) * Math.PI * 2;
            return [Math.cos(a) * L.rCore * 1.18, Math.sin(a) * L.rCore * 1.18];
        })]
    });
    const gyroRing = makeMesh('phoenix_core_gyro_ring', gyroRingGeo, matBrassSpin);
    gyroRing.userData.allowFloat = true;
    corePivot.add(gyroRing);

    // Core cradle pedestal struts connecting deck to core height
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`phoenix_core_cradle_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.34 * S, L.deckH + 0.12 * S, L.coreLocalZ], [sgn * 0.32 * S, L.coreLocalY - 0.16 * S, L.coreLocalZ], 0.04 * S, matBrass, { parent: turretYawPivot, embed: 0.04 * S });
    }

    // ---- 4. BARREL PITCH PIVOT (Sculpted Phoenix Head Cowling) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const headHousing = markNamedPart(makeMesh('phoenix_head_cowling', makeRoundedBox(0.74 * S, 0.62 * S, 0.96 * S, 0.14 * S, 2, 2.30, 0.88), matTrim));
    headHousing.position.set(0, 0.06 * S, 0.12 * S);
    barrelPitchPivot.add(headHousing);

    // Upper Hooked Golden Beak Hood & Lower Jaw Shroud (+Z)
    const upperBeakPts = [[-0.20 * S, 0.14 * S], [0.62 * S, 0.16 * S], [0.96 * S, 0.04 * S], [0.86 * S, -0.04 * S], [0.44 * S, 0.04 * S], [-0.20 * S, 0.02 * S]];
    const upperBeak = markNamedPart(makeMesh('phoenix_upper_beak', bakeConvexEdgeHighlight(makeBeveledExtrude(upperBeakPts, 0.42 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.03 * S })), matBrass));
    upperBeak.position.set(0, 0.24 * S, 0.24 * S);
    barrelPitchPivot.add(upperBeak);

    const lowerBeakPts = [[-0.16 * S, -0.04 * S], [0.58 * S, -0.06 * S], [0.78 * S, -0.14 * S], [0.46 * S, -0.22 * S], [-0.16 * S, -0.18 * S]];
    const lowerBeak = makeMesh('phoenix_lower_beak', bakeConvexEdgeHighlight(makeBeveledExtrude(lowerBeakPts, 0.36 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S })), matBrass);
    lowerBeak.position.set(0, -0.16 * S, 0.22 * S);
    barrelPitchPivot.add(lowerBeak);

    // Crown Crest Plumes & Glowing Phoenix Eyes
    for (let c = 0; c < 3; c++) {
        const cLen = (0.58 - c * 0.10) * S;
        const cGeo = makeFeatherGeo(cLen, 0.16 * S, 0.045 * S, { style: 'plume_phoenix', droop: -0.05, segL: 4, ringPts: 6 });
        const crest = makeMesh(`phoenix_head_crest_${c + 1}`, cGeo, c === 0 ? matBrass : matTrim);
        crest.position.set(0, 0.34 * S - c * 0.04 * S, 0.14 * S - c * 0.16 * S);
        crest.rotation.set(-0.54 - c * 0.08, Math.PI, 0, 'YXZ');
        barrelPitchPivot.add(crest);
        cGeo.dispose();
    }

    const eyeGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.55, scaleY: 0.72, scaleZ: 1.45 });
    const browGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eye = makeMesh(`phoenix_eye_${side}`, eyeGeo, matCore, false);
        eye.position.set(sgn * 0.35 * S, 0.14 * S, 0.34 * S);
        eye.rotation.y = sgn * 0.18;
        barrelPitchPivot.add(eye);
        const brow = makeMesh(`phoenix_brow_${side}`, browGeo, matBrass);
        brow.position.set(sgn * 0.36 * S, 0.24 * S, 0.32 * S);
        brow.rotation.set(0.18, sgn * 0.16, -sgn * 0.22);
        barrelPitchPivot.add(brow);
    }
    eyeGeo.dispose(); browGeo.dispose(); rivetGeo.dispose();

    // ---- 5. RECOIL PIVOT (Solar Flame Cannon Barrel) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.28 * S, 0] }
    }));

    const barrelPairs = [
        [0, 0], [L.rBarrelBase, 0], [L.rBarrelBase, L.barrelLen * 0.34],
        [L.rBarrelBase * 0.84, L.barrelLen * 0.38], [L.rBarrelTip, L.barrelLen * 0.84],
        [L.rBarrelTip * 1.24, L.barrelLen * 0.88], [L.rBarrelTip * 1.24, L.barrelLen],
        [L.rBarrelTip * 0.74, L.barrelLen], [L.rBarrelTip * 0.66, L.barrelLen * 0.86], [0, L.barrelLen * 0.86]
    ];
    const barrelMesh = markNamedPart(makeMesh('phoenix_flame_barrel', makeLatheProfile(barrelPairs, 14, null, 38), matIron));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(barrelMesh);

    const coolRingPairs = [[0, 0], [L.rBarrelBase * 1.12, 0], [L.rBarrelBase * 1.12, 0.06 * S], [L.rBarrelTip * 0.9, 0.06 * S], [0, 0.06 * S]];
    const coolRingGeo = makeLatheProfile(coolRingPairs, 12, null, 38);
    for (const [ri, rz] of [[1, L.barrelLen * 0.28], [2, L.barrelLen * 0.56], [3, L.barrelLen * 0.86]]) {
        const ring = makeMesh(`phoenix_barrel_ring_${ri}`, coolRingGeo, matBrass);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, 0, rz);
        recoilPivot.add(ring);
    }
    coolRingGeo.dispose();

    const muzzleCore = makeMesh('phoenix_muzzle_bore_glow', makeLatheProfile([[0, 0], [L.rBarrelTip * 0.68, 0], [L.rBarrelTip * 0.68, 0.05 * S], [0, 0.05 * S]], 10), matCore, false);
    muzzleCore.rotation.x = Math.PI * 0.5;
    muzzleCore.position.set(0, 0, L.barrelLen * 0.87);
    recoilPivot.add(muzzleCore);

    // ---- 6. SOCKETS & COLLIDERS ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleTipZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.coreLocalY + L.rCore * 1.65, L.coreLocalZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(baseColliders, { name: 'col_phoenix_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_phoenix_tower_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}