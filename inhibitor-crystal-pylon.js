// Asset: inhibitor_crystal_pylon | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Role: Armored arcane defense inhibitor pylon with levitating faceted crystal core & gyroscopic containment rings.

export const meta = {
    id: 'inhibitor_crystal_pylon',
    name: 'Inhibitor Crystal Pylon',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_rings', 'floating_core', 'night_glow', 'equippable_sockets'],
    sceneTags: ['pylon', 'inhibitor', 'crystal', 'tower_defense', 'arcane', 'turret', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cobalt', options: ['arcane_cobalt', 'crimson_void', 'emerald_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.6, step: 0.2 },
        hasContainmentRings: { type: 'boolean', group: 'structure', default: true },
        hasRelayPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Cobalt Pylon', values: { colorway: 'arcane_cobalt', accentColor: '', pylonHeight: 4.4, hasContainmentRings: true, hasRelayPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Spire', values: { colorway: 'arcane_cobalt', accentColor: '', pylonHeight: 3.4, hasContainmentRings: false, hasRelayPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Void Citadel', values: { colorway: 'crimson_void', accentColor: '', pylonHeight: 5.6, hasContainmentRings: true, hasRelayPylons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sanctum Overdrive', values: { colorway: 'emerald_sanctum', accentColor: '#00E5FF', pylonHeight: 4.6, hasContainmentRings: true, hasRelayPylons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Ring Spire', values: { colorway: 'crimson_void', accentColor: '#FF3B6B', pylonHeight: 4.2, hasContainmentRings: true, hasRelayPylons: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arcane_obelisk_turret', 'nexus_mana_conduit', 'runic_shield_generator', 'crystalline_lane_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cobalt', 'crimson_void', 'emerald_sanctum'], 'arcane_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonHeight = clamp(options.pylonHeight, 3.4, 5.6, 4.4);
    const hasContainmentRings = options.hasContainmentRings !== undefined ? Boolean(options.hasContainmentRings) : true;
    const hasRelayPylons = options.hasRelayPylons !== undefined ? Boolean(options.hasRelayPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonHeight, hasContainmentRings, hasRelayPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arcane_cobalt: { stone: '#7C8594', stoneDark: '#4D5564', bronze: '#D4A24C', iron: '#383F4B', crystal: '#38B6FF', core: '#00E5FF', moss: '#4E9E56' },
        crimson_void: { stone: '#6E6976', stoneDark: '#413C49', bronze: '#C88D48', iron: '#34303B', crystal: '#FF4F79', core: '#FF3B6B', moss: '#5C7C4E' },
        emerald_sanctum: { stone: '#7C8882', stoneDark: '#4B5752', bronze: '#D9AE54', iron: '#36423E', crystal: '#34D399', core: '#2CE8B8', moss: '#56A846' }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
    const coreHex = resolveHex(accentColor, pal.core);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const H = pylonHeight * S;
    const plinthH = 0.38 * S;
    const pedestalH = H * 0.24;
    const rRingOuter = Math.min(0.82 * S, H * 0.19);
    const coreCenterY = plinthH + pedestalH + Math.max(H * 0.34, rRingOuter + 0.28 * S);
    const buttressTopY = coreCenterY + rRingOuter + 0.30 * S;
    const crownY = buttressTopY + 0.16 * S;

    const L = strictLayout({
        S,
        H,
        plinthW: 3.16 * S,
        plinthH,
        plinthDeckW: 2.74 * S,
        plinthDeckH: 0.18 * S,
        pedestalH,
        rPedestal: 0.68 * S,
        rCrystal: Math.min(0.38 * S, rRingOuter * 0.50),
        crystalH: Math.min(1.48 * S, rRingOuter * 1.85),
        rRingOuter,
        rRingInner: rRingOuter * 0.74,
        coreCenterY,
        buttressTopY,
        crownY,
        rGauge: 0.15 * S,
        hasContainmentRings,
        hasRelayPylons
    });

    const matStone = makeMat('mat_pylon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoBottom: 0.56, aoTop: 1.0
    });
    const matStoneDark = makeMat('mat_pylon_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone',
        aoBottom: 0.52, aoTop: 0.98
    });
    const matBronze = makeMat('mat_pylon_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_pylon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_pylon_crystal', 'glass_clear', {
        color: crystalHex, roughness: 0.10, metalness: 0.18, clearcoat: 0.82, clearcoatRoughness: 0.10,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide,
        emissive: crystalHex, emissiveIntensity: nightMode ? 0.45 : 0.14,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.14, nightEmissive: crystalHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_pylon_core_glow', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.65, nightEmissive: coreHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matMoss = makeMat('mat_pylon_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });

    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
        const g = rHex(applied.accentColor, p.core);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_pylon_stone) matByName.mat_pylon_stone.color.set(p.stone);
        if (matByName.mat_pylon_stone_dark) matByName.mat_pylon_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pylon_bronze) matByName.mat_pylon_bronze.color.set(p.bronze);
        if (matByName.mat_pylon_iron) matByName.mat_pylon_iron.color.set(p.iron);
        if (matByName.mat_pylon_moss) matByName.mat_pylon_moss.color.set(p.moss);
        if (matByName.mat_pylon_crystal) {
            matByName.mat_pylon_crystal.color.set(c);
            setDayEmissive(matByName.mat_pylon_crystal, c, 0.14);
            setNightEmissive(matByName.mat_pylon_crystal, c, 0.45);
        }
        if (matByName.mat_pylon_core_glow) {
            matByName.mat_pylon_core_glow.color.set(g);
            setDayEmissive(matByName.mat_pylon_core_glow, g, 0.65);
            setNightEmissive(matByName.mat_pylon_core_glow, g, 1.85);
        }
    });

    const deckTopY = L.plinthH + L.plinthDeckH - 0.02 * S;

    const plinthBase = markNamedPart(makeMesh('pylon_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.09 * S, 2, 2.4, 0.94), matStoneDark));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh('pylon_plinth_deck', makeRoundedBox(L.plinthDeckW, L.plinthDeckH, L.plinthDeckW, 0.06 * S, 2, 2.45, 0.95), matStone));
    plinthDeck.position.set(0, L.plinthH - 0.02 * S + L.plinthDeckH * 0.5, 0);
    animGroup.add(plinthDeck);

    const plinthCollarGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.48, 0], [L.rPedestal * 1.54, 0.06 * S],
        [L.rPedestal * 1.44, 0.12 * S], [L.rPedestal * 1.24, 0.16 * S], [0, 0.16 * S]
    ], 8);
    const plinthCollar = makeMesh('pylon_plinth_collar', bakeConvexEdgeHighlight(plinthCollarGeo), matBronze);
    plinthCollar.position.set(0, deckTopY - 0.02 * S, 0);
    animGroup.add(plinthCollar);

    const stairGeo = makeRoundedBox(0.76 * S, 0.14 * S, 0.34 * S, 0.03 * S, 1, 2.5);
    const stairLowerGeo = makeRoundedBox(0.90 * S, 0.14 * S, 0.48 * S, 0.03 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const sa = Math.sin(ang), ca = Math.cos(ang);
        const rStep = L.plinthDeckW * 0.5 + 0.05 * S;
        const stepTop = makeMesh(`plinth_step_top_${i + 1}`, stairGeo, matStone);
        stepTop.position.set(sa * rStep, L.plinthH - 0.03 * S, ca * rStep);
        stepTop.rotation.y = ang;
        const stepBot = makeMesh(`plinth_step_bot_${i + 1}`, stairLowerGeo, matStoneDark);
        stepBot.position.set(sa * (rStep + 0.10 * S), 0.07 * S, ca * (rStep + 0.10 * S));
        stepBot.rotation.y = ang;
        animGroup.add(stepTop, stepBot);
    }
    stairGeo.dispose(); stairLowerGeo.dispose();

    const pedBaseY = deckTopY + 0.10 * S;
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.12, 0], [L.rPedestal * 1.06, L.pedestalH * 0.18],
        [L.rPedestal * 0.96, L.pedestalH * 0.72], [L.rPedestal * 1.08, L.pedestalH * 0.88],
        [L.rPedestal * 0.92, L.pedestalH], [0, L.pedestalH]
    ], 8);
    const pedestal = markNamedPart(makeMesh('pylon_central_pedestal', bakeConvexEdgeHighlight(pedGeo), matStone));
    pedestal.position.set(0, pedBaseY, 0);
    animGroup.add(pedestal);

    const emitterDishGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 0.86, 0], [L.rPedestal * 0.98, 0.10 * S],
        [L.rPedestal * 0.74, 0.22 * S], [L.rPedestal * 0.42, 0.14 * S], [0, 0.10 * S]
    ], 12);
    const emitterDish = markNamedPart(makeMesh('pylon_emitter_dish', bakeConvexEdgeHighlight(emitterDishGeo), matBronze));
    emitterDish.position.set(0, pedBaseY + L.pedestalH - 0.03 * S, 0);
    animGroup.add(emitterDish);

    const emitterLensGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 0.36, 0], [L.rPedestal * 0.40, 0.05 * S],
        [L.rPedestal * 0.22, 0.10 * S], [0, 0.11 * S]
    ], 12);
    const emitterLens = makeMesh('pylon_emitter_lens', emitterLensGeo, matCoreGlow, false);
    emitterLens.position.set(0, pedBaseY + L.pedestalH + 0.06 * S, 0);
    animGroup.add(emitterLens);

    const frontHatch = markNamedPart(makeMesh('pylon_front_rune_hatch', makeRecessedPanel(0.54 * S, 0.68 * S, 0.16 * S, 0.06 * S, 0.075 * S, 0.015 * S), matBronze));
    frontHatch.position.set(0, pedBaseY + L.pedestalH * 0.48, L.rPedestal + 0.02 * S);
    animGroup.add(frontHatch);

    const runeDecalMat = makeCanvasDecal('mat_pylon_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: coreHex });
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.74, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.26, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = coreHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('INHIB-01', w * 0.5, h * 0.92, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.20, nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });
    mountSurfaceDecal('pylon_front_rune_decal', frontHatch, runeDecalMat, [0.38 * S, 0.52 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearBox = markNamedPart(makeMesh('pylon_rear_conduit_housing', makeRoundedBox(0.62 * S, 0.62 * S, 0.22 * S, 0.03 * S, 2, 2.5), matIron));
    rearBox.position.set(0, pedBaseY + L.pedestalH * 0.46, -(L.rPedestal - 0.02 * S));
    animGroup.add(rearBox);

    const rearGaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge * 1.06, 0.04 * S], [L.rGauge * 0.96, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const rearGauge = makeMesh('pylon_rear_pressure_gauge', rearGaugeGeo, matBronze);
    rearGauge.position.set(0, pedBaseY + L.pedestalH * 0.52, -(L.rPedestal + 0.08 * S));
    rearGauge.rotation.x = -Math.PI * 0.5;
    animGroup.add(rearGauge);

    const dialDecalMat = makeCanvasDecal('mat_pylon_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C232D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12 });
    mountSurfaceDecal('pylon_rear_gauge_dial', rearGauge, dialDecalMat, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `pylon_rear_pipe_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.22 * S, deckTopY - 0.02 * S, -(L.rPedestal + 0.06 * S)],
            [sx * 0.22 * S, pedBaseY + L.pedestalH * 0.82, -(L.rPedestal + 0.03 * S)],
            0.036 * S, matBronze, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const rBowIn = Math.max(L.rRingOuter + 0.22 * S, 1.02 * S);
    const rBowOut = rBowIn + 0.34 * S;
    const bBotY = deckTopY - 0.03 * S;
    const bMidY = L.coreCenterY;
    const bTopY = L.buttressTopY;
    const clawPts = [
        [L.rPedestal * 1.05, bBotY],
        [L.rPedestal * 1.48, bBotY],
        [rBowOut, bBotY + (bMidY - bBotY) * 0.42],
        [rBowOut + 0.06 * S, bMidY],
        [rBowOut - 0.12 * S, bMidY + (bTopY - bMidY) * 0.58],
        [L.rRingOuter * 0.94, bTopY],
        [L.rRingOuter * 0.68, bTopY - 0.08 * S],
        [rBowIn, bMidY + (bTopY - bMidY) * 0.45],
        [rBowIn + 0.04 * S, bMidY],
        [rBowIn - 0.08 * S, bBotY + (bMidY - bBotY) * 0.38]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.26 * S, 0.032 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.20 * S, 0.44 * S, 0.035 * S, 2, 2.4));
    const tipGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.09 * S, 0.04 * S], [0.11 * S, 0.16 * S], [0, 0.32 * S]
    ], 6));
    const footBracketGeo = makeRoundedBox(0.38 * S, 0.24 * S, 0.42 * S, 0.04 * S, 2, 2.4);

    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const sa = Math.sin(ang), ca = Math.cos(ang);
        const claw = markNamedPart(makeMesh(`pylon_buttress_${i + 1}`, clawGeo, matStone));
        claw.rotation.y = ang;
        animGroup.add(claw);

        const rFoot = L.rPedestal * 1.28;
        const foot = makeMesh(`buttress_foot_${i + 1}`, footBracketGeo, matStoneDark);
        foot.position.set(sa * rFoot, deckTopY + 0.08 * S, ca * rFoot);
        foot.rotation.y = ang;
        animGroup.add(foot);

        const rClamp = (rBowIn + rBowOut) * 0.5 + 0.02 * S;
        const clampMesh = makeMesh(`buttress_clamp_${i + 1}`, clampGeo, matBronze);
        clampMesh.position.set(sa * rClamp, bMidY, ca * rClamp);
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);

        const rTip = L.rRingOuter * 0.72;
        const tip = makeMesh(`buttress_emitter_${i + 1}`, tipGeo, matCoreGlow, false);
        tip.position.set(sa * rTip, bTopY - 0.06 * S, ca * rTip);
        tip.rotation.y = ang;
        tip.rotateX(-0.55);
        animGroup.add(tip);
    }
    clawGeo.dispose(); clampGeo.dispose(); tipGeo.dispose(); footBracketGeo.dispose();

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'crystal_float',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.12 * S, 0.12 * S] },
        idleMotion: { bobAmpMeters: 0.08 * S, bobHz: 0.65 }
    }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));

    const halfCH = L.crystalH * 0.5;
    const crystalOuterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfCH],
        [L.rCrystal * 0.76, -halfCH * 0.38],
        [L.rCrystal, 0.08 * halfCH],
        [L.rCrystal * 0.64, halfCH * 0.56],
        [0, halfCH]
    ], 6)));
    const crystalOuter = markNamedPart(makeMesh('inhibitor_crystal_shell', crystalOuterGeo, matCrystal, false));
    crystalOuter.userData.allowFloat = true;
    corePivot.add(crystalOuter);

    const crystalHeartGeo = makeFaceted(makeLatheProfile([
        [0, -halfCH * 0.68],
        [L.rCrystal * 0.48, -halfCH * 0.20],
        [L.rCrystal * 0.54, halfCH * 0.10],
        [0, halfCH * 0.68]
    ], 6));
    const crystalHeart = markNamedPart(makeMesh('inhibitor_crystal_heart', crystalHeartGeo, matCoreGlow, false));
    crystalHeart.userData.allowFloat = true;
    corePivot.add(crystalHeart);

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfCH * 0.58], [L.rCrystal * 0.82, -halfCH * 0.42],
        [L.rCrystal * 0.88, -halfCH * 0.26], [L.rCrystal * 0.68, -halfCH * 0.22], [0, -halfCH * 0.50]
    ], 6));
    const cradleCap = makeMesh('core_cradle_cap', cradleGeo, matBronze);
    cradleCap.userData.allowFloat = true;
    corePivot.add(cradleCap);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.24 * S], [0.11 * S, -0.06 * S], [0.13 * S, 0.08 * S], [0, 0.30 * S]
    ], 5)));
    for (let s = 0; s < 3; s++) {
        const sang = s * (Math.PI * 2 / 3) + 0.45;
        const rOrbit = L.rCrystal * 1.12;
        const shard = makeMesh(`core_satellite_shard_${s + 1}`, shardGeo, matCrystal, false);
        shard.position.set(Math.sin(sang) * rOrbit, (s - 1) * 0.14 * S, Math.cos(sang) * rOrbit);
        shard.rotation.set(0.24 + (rand() - 0.5) * 0.10, sang, -0.18 + (rand() - 0.5) * 0.08);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    if (L.hasContainmentRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        }));
        const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.18, 0, 0.10] });

        const outerPts = [];
        for (let k = 0; k < 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
        }
        const outerRingMesh = markNamedPart(makeMesh('containment_ring_outer', makeTaperedTube(outerPts, 0.052 * S, 36, 8, { closed: true, profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }), matBronze));
        outerRingMesh.userData.allowFloat = true;
        ringOuterOffset.add(outerRingMesh);

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.025 * S, 1, 2.5));
        const nodeGemGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        for (let n = 0; n < 4; n++) {
            const na = n * Math.PI * 0.5;
            const nm = makeMesh(`ring_outer_node_${n + 1}`, nodeGeo, matIron);
            nm.position.set(Math.cos(na) * L.rRingOuter, 0, Math.sin(na) * L.rRingOuter);
            nm.rotation.y = -na;
            nm.userData.allowFloat = true;
            const ng = makeMesh(`ring_outer_pip_${n + 1}`, nodeGemGeo, matCoreGlow, false);
            ng.position.set(Math.cos(na) * (L.rRingOuter + 0.05 * S), 0, Math.sin(na) * (L.rRingOuter + 0.05 * S));
            ng.userData.allowFloat = true;
            ringOuterOffset.add(nm, ng);
        }
        nodeGeo.dispose(); nodeGemGeo.dispose();

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: -20, spinAxis: 'x' }
        }));
        const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.24, 0.35, 0.28] });

        const innerPts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            innerPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
        }
        const innerRingMesh = markNamedPart(makeMesh('containment_ring_inner', makeTaperedTube(innerPts, 0.036 * S, 32, 8, { closed: true, profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] }), matIron));
        innerRingMesh.userData.allowFloat = true;
        ringInnerOffset.add(innerRingMesh);

        const studGeo = makeFaceted(makeLatheProfile([[0, -0.06 * S], [0.055 * S, 0], [0, 0.06 * S]], 5));
        for (let n = 0; n < 4; n++) {
            const na = n * Math.PI * 0.5 + Math.PI * 0.25;
            const st = makeMesh(`ring_inner_stud_${n + 1}`, studGeo, matBronze);
            st.position.set(Math.cos(na) * L.rRingInner, 0, Math.sin(na) * L.rRingInner);
            st.userData.allowFloat = true;
            ringInnerOffset.add(st);
        }
        studGeo.dispose();
    }

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.crownY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    }));

    const apexGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S], [0.14 * S, 0], [0.10 * S, 0.14 * S], [0, 0.30 * S]
    ], 6)));
    const apexCrystal = markNamedPart(makeMesh('crown_apex_focus', apexGeo, matCoreGlow, false));
    apexCrystal.userData.allowFloat = true;
    turretYawPivot.add(apexCrystal);

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.24 * S, -0.12 * S], [0.46 * S, -0.02 * S], [0.36 * S, 0.24 * S], [0.22 * S, 0.14 * S]
    ], 0.08 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.018 * S }));
    for (let f = 0; f < 3; f++) {
        const fang = f * (Math.PI * 2 / 3);
        const fin = makeMesh(`crown_focus_fin_${f + 1}`, finGeo, matBronze);
        fin.rotation.y = fang;
        fin.userData.allowFloat = true;
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const maxStaticY = L.coreCenterY - L.rRingOuter - 0.14 * S;
    if (L.hasRelayPylons) {
        const relayX = L.plinthDeckW * 0.35;
        const relayZ = L.plinthDeckW * 0.14;
        const relayH = Math.min(0.68 * S, Math.max(0.46 * S, maxStaticY - deckTopY - 0.36 * S));
        const relayBox = markNamedPart(makeMesh('relay_capacitor_box', makeRoundedBox(0.50 * S, relayH, 0.56 * S, 0.04 * S, 2, 2.45, 0.94), matIron));
        relayBox.position.set(relayX, deckTopY + relayH * 0.5 - 0.02 * S, relayZ);
        animGroup.add(relayBox);

        const relayHatch = makeMesh('relay_diagnostics_hatch', makeRecessedPanel(0.32 * S, relayH * 0.58, 0.08 * S, 0.035 * S, 0.04 * S, 0.01 * S, { upAxis: '+x' }), matBronze);
        relayHatch.position.set(relayX + 0.25 * S, deckTopY + relayH * 0.52, relayZ);
        animGroup.add(relayHatch);

        const antTopY = Math.min(deckTopY + relayH + 0.34 * S, maxStaticY);
        makeStrutBetween('relay_antenna_mast', [relayX - 0.08 * S, deckTopY + relayH - 0.04 * S, relayZ - 0.10 * S], [relayX - 0.08 * S, antTopY, relayZ - 0.10 * S], 0.024 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        const antOrb = makeMesh('relay_antenna_orb', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matCoreGlow, false);
        antOrb.position.set(relayX - 0.08 * S, antTopY + 0.03 * S, relayZ - 0.10 * S);
        animGroup.add(antOrb);

        for (const dz of [-0.12 * S, 0.12 * S]) {
            const conduitGeo = makeTaperedTube([
                [relayX - 0.20 * S, deckTopY + relayH * 0.45, relayZ + dz],
                [relayX * 0.64, deckTopY + relayH * 0.32, relayZ * 0.55 + dz],
                [L.rPedestal * 0.88, pedBaseY + L.pedestalH * 0.36, dz * 0.8]
            ], 0.042 * S, 14, 8);
            animGroup.add(makeMesh(`relay_conduit_${dz > 0 ? 'f' : 'b'}`, conduitGeo, matIron));
        }

        const wayX = -L.plinthDeckW * 0.36;
        const wayZ = -L.plinthDeckW * 0.18;
        const wayH = Math.min(0.96 * S, Math.max(0.64 * S, maxStaticY - deckTopY - 0.08 * S));
        const waystone = markNamedPart(makeMesh('anchor_waystone', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, wayH, 0.34 * S, 0.045 * S, 2, 2.4, 0.78)), matStone));
        waystone.position.set(wayX, deckTopY + wayH * 0.5 - 0.03 * S, wayZ);
        waystone.rotation.set(0.04, 0.32, -0.05);
        animGroup.add(waystone);

        const wayCollar = makeMesh('waystone_bronze_collar', makeRoundedBox(0.42 * S, 0.10 * S, 0.38 * S, 0.025 * S, 1, 2.5), matBronze);
        wayCollar.position.set(wayX, deckTopY + wayH * 0.34, wayZ);
        wayCollar.rotation.set(0.04, 0.32, -0.05);
        animGroup.add(wayCollar);

        const wayRune = makeMesh('waystone_rune_band', makeRoundedBox(0.34 * S, 0.06 * S, 0.31 * S, 0.015 * S, 1, 2.6), matCoreGlow, false);
        wayRune.position.set(wayX, deckTopY + wayH * 0.62, wayZ);
        wayRune.rotation.set(0.04, 0.32, -0.05);
        animGroup.add(wayRune);
    }

    const smallCrystalGeo = makeFaceted(makeLatheProfile([[0, 0], [0.09 * S, 0.08 * S], [0.07 * S, 0.24 * S], [0, 0.36 * S]], 5));
    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.15 });
    for (const [ci, cx, cz, rx, rz] of [
        [1, -L.plinthDeckW * 0.34, L.plinthDeckW * 0.32, 0.12, -0.18],
        [2, L.plinthDeckW * 0.34, -L.plinthDeckW * 0.34, -0.16, 0.14]
    ]) {
        const cr = makeMesh(`plinth_crystal_${ci}`, smallCrystalGeo, matCrystal, false);
        cr.position.set(cx, deckTopY - 0.03 * S, cz);
        cr.rotation.set(rx, ci * 1.1, rz);
        const ms = makeMesh(`plinth_moss_${ci}`, mossGeo, matMoss);
        ms.position.set(cx * 0.88, deckTopY + 0.02 * S, cz * 0.90);
        animGroup.add(cr, ms);
    }
    smallCrystalGeo.dispose(); mossGeo.dispose();

    addSocket('turret_muzzle', turretYawPivot, [0, 0.32 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('front_entry', animGroup, [0, deckTopY, L.plinthW * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownY + 0.34 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('port_a', animGroup, [L.rPedestal + 0.06 * S, pedBaseY + L.pedestalH * 0.42, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_pylon_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_pylon_tower',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, (deckTopY + L.crownY) * 0.5, 0],
        radius: Math.max(L.rRingOuter + 0.34 * S, 1.15 * S),
        height: Math.max(1.0 * S, L.crownY - deckTopY),
        axis: 'y',
        layer: 'architecture'
    });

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