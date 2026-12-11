// Asset: mech_riot_shield_tower | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Sci-Fi Vinyl-Chibi Mech Tower Shield with Articulated Blast Wings & Energy Core

export const meta = {
    id: 'mech_riot_shield_tower',
    name: 'Mech Riot Shield Tower',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'deployable_blast_wings', 'energy_core', 'ballistic_viewport'],
    sceneTags: ['weapon', 'shield', 'tower_shield', 'riot_shield', 'mech', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.38, min: 1.12, max: 1.64, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.82, step: 0.04 },
        hasBlastWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Vanguard Tower', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.38, shieldWidth: 0.68, hasBlastWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Riot Shield', values: { rarity: 'rare', accentColor: '', shieldHeight: 1.12, shieldWidth: 0.56, hasBlastWings: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Siege Bulwark', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.64, shieldWidth: 0.82, hasBlastWings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Barrier', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 1.44, shieldWidth: 0.68, hasBlastWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Wide Wall', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.28, shieldWidth: 0.78, hasBlastWings: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['mech_pulse_carbine', 'heavy_mech_power_hammer', 'tactical_mech_jetpack', 'mech_deployable_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeStrutBetween, inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 1.12, 1.64, 1.38);
    const shieldWidth = clamp(options.shieldWidth, 0.56, 0.82, 0.68);
    const hasBlastWings = options.hasBlastWings !== undefined ? Boolean(options.hasBlastWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasBlastWings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rare: { armor: '#4E5D6C', trim: '#B8C4D0', chassis: '#2E343E', stripe: '#D4A24C', rubber: '#262A30', glow: '#2F81F7', glass: '#7CC6E8' },
        epic: { armor: '#3D4859', trim: '#8E99A8', chassis: '#242933', stripe: '#FF9E2C', rubber: '#22262C', glow: '#00E5FF', glass: '#68C4E0' },
        legendary: { armor: '#D8DEE6', trim: '#D4A24C', chassis: '#2C323C', stripe: '#C93B4B', rubber: '#24282E', glow: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        h: shieldHeight * S,
        w: shieldWidth * S,
        halfH: shieldHeight * 0.5 * S,
        halfW: shieldWidth * 0.5 * S,
        hullThickZ: 0.088 * S,
        hullCenterZ: 0.148 * S,
        frontZ: (0.148 + 0.044) * S,
        rearZ: (0.148 - 0.044) * S,
        visorY: shieldHeight * 0.255 * S,
        coreY: shieldHeight * 0.015 * S,
        apronY: -shieldHeight * 0.235 * S,
        gripLen: 0.26 * S,
        rGrip: 0.025 * S,
        rBolt: 0.014 * S,
        rCore: 0.056 * S,
        wingW: shieldWidth * 0.27 * S,
        wingH: shieldHeight * 0.62 * S,
        wingThickZ: 0.046 * S,
        hasBlastWings
    });

    const matArmor = makeMat('mat_shield_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_shield_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'carbon_weave'
    });
    const matStripe = makeMat('mat_shield_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.18
    });
    const matRubber = makeMat('mat_shield_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_shield_grip', 'secondary_trim', {
        color: '#2B3038', roughness: 0.76, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_shield_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_armor) matByName.mat_shield_armor.color.set(p.armor);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_chassis) matByName.mat_shield_chassis.color.set(p.chassis);
        if (matByName.mat_shield_stripe) matByName.mat_shield_stripe.color.set(p.stripe);
        if (matByName.mat_shield_glass) matByName.mat_shield_glass.color.set(p.glass);
        if (matByName.mat_shield_emissive) {
            matByName.mat_shield_emissive.color.set(g);
            setDayEmissive(matByName.mat_shield_emissive, g, 0.38);
            setNightEmissive(matByName.mat_shield_emissive, g, 1.55);
        }
    });

    // ---- Layer 1: Primary Sculpted Tower Hull & Siege Ram Base ----
    const hullPts = [
        [-L.halfW * 0.64, L.halfH],
        [L.halfW * 0.64, L.halfH],
        [L.halfW, L.halfH * 0.72],
        [L.halfW * 0.96, L.halfH * 0.12],
        [L.halfW * 0.84, -L.halfH * 0.18],
        [L.halfW * 0.90, -L.halfH * 0.72],
        [L.halfW * 0.56, -L.halfH],
        [-L.halfW * 0.56, -L.halfH],
        [-L.halfW * 0.90, -L.halfH * 0.72],
        [-L.halfW * 0.84, -L.halfH * 0.18],
        [-L.halfW * 0.96, L.halfH * 0.12],
        [-L.halfW, L.halfH * 0.72]
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullPts, L.hullThickZ, 0.016 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.12);
    const hullMesh = markNamedPart(makeMesh('shield_hull_core', hullGeo, matChassis));
    hullMesh.position.set(0, 0, L.hullCenterZ);
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.74, 0.11 * S, L.hullThickZ * 1.18, 0.018 * S, 2, 2.5));
    const crownMesh = markNamedPart(makeMesh('shield_crown_brow', crownGeo, matArmor));
    crownMesh.position.set(0, L.halfH - 0.028 * S, L.hullCenterZ + 0.016 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const ramShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.68, 0.10 * S, L.hullThickZ * 1.24, 0.016 * S, 2, 2.5));
    const ramShoe = markNamedPart(makeMesh('shield_ram_base', ramShoeGeo, matTrim));
    ramShoe.position.set(0, -L.halfH + 0.022 * S, L.hullCenterZ + 0.014 * S);
    animGroup.add(ramShoe);
    ramShoeGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, 0.02 * S], [0.042 * S, 0.02 * S], [0.024 * S, -0.095 * S], [-0.024 * S, -0.095 * S]
    ], 0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    for (const sx of [-1, 1]) {
        const cleat = makeMesh(`shield_ground_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matChassis);
        cleat.position.set(sx * L.w * 0.22, -L.halfH - 0.005 * S, L.hullCenterZ + 0.012 * S);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // ---- Layer 2: Stepped Front Reactive Armor & Armored Ballistic Viewport ----
    const upperPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.84, L.h * 0.26, 0.036 * S, 0.014 * S, 2, 2.5));
    const upperPlate = markNamedPart(makeMesh('shield_upper_armor', upperPlateGeo, matArmor));
    upperPlate.position.set(0, L.visorY + 0.02 * S, L.frontZ + 0.008 * S);
    animGroup.add(upperPlate);
    upperPlateGeo.dispose();

    const visorW = L.w * 0.56;
    const visorH = 0.115 * S;
    const visorFrameGeo = makeRecessedPanel(visorW, visorH, 0.034 * S, 0.024 * S, 0.018 * S, 0.008 * S, { face: '+z' });
    const visorFrame = markNamedPart(makeMesh('shield_viewport_frame', visorFrameGeo, matChassis));
    visorFrame.position.set(0, L.visorY + 0.01 * S, L.frontZ + 0.028 * S);
    animGroup.add(visorFrame);
    visorFrameGeo.dispose();

    const visorGlassGeo = makeRoundedBox(visorW - 0.046 * S, visorH - 0.046 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const visorGlass = markNamedPart(makeMesh('shield_viewport_glass', visorGlassGeo, matGlass, false));
    visorGlass.position.set(0, L.visorY + 0.01 * S, L.frontZ + 0.032 * S);
    animGroup.add(visorGlass);
    visorGlassGeo.dispose();

    const visorBarGeo = makeRoundedBox(0.018 * S, visorH - 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const vBar = makeMesh(`shield_viewport_mullion_${sx > 0 ? 'l' : 'r'}`, visorBarGeo, matTrim);
        vBar.position.set(sx * visorW * 0.18, L.visorY + 0.01 * S, L.frontZ + 0.041 * S);
        animGroup.add(vBar);
    }
    visorBarGeo.dispose();

    const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.24, L.h * 0.16, 0.038 * S, 0.012 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const era = makeMesh(`shield_era_block_${sx > 0 ? 'l' : 'r'}`, eraGeo, matArmor);
        era.position.set(sx * L.w * 0.31, L.coreY + 0.02 * S, L.frontZ + 0.014 * S);
        animGroup.add(era);
    }
    eraGeo.dispose();

    const apronPts = [
        [-L.halfW * 0.78, L.h * 0.17],
        [L.halfW * 0.78, L.h * 0.17],
        [L.halfW * 0.72, -L.h * 0.12],
        [L.halfW * 0.44, -L.h * 0.21],
        [-L.halfW * 0.44, -L.h * 0.21],
        [-L.halfW * 0.72, -L.h * 0.12]
    ];
    const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apronPts, 0.034 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }), 0.13);
    const apronMesh = markNamedPart(makeMesh('shield_lower_apron', apronGeo, matArmor));
    apronMesh.position.set(0, L.apronY, L.frontZ + 0.012 * S);
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const cheekTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.h * 0.42, 0.042 * S, 0.012 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cTrim = makeMesh(`shield_bumper_rail_${sx > 0 ? 'l' : 'r'}`, cheekTrimGeo, matTrim);
        cTrim.position.set(sx * (L.halfW - 0.018 * S), L.h * 0.06, L.frontZ + 0.004 * S);
        animGroup.add(cTrim);
    }
    cheekTrimGeo.dispose();

    const stripeGeo = makeRoundedBox(L.w * 0.46, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const topStripe = makeMesh('shield_brow_stripe', stripeGeo, matStripe);
    topStripe.position.set(0, L.halfH - 0.028 * S, L.hullCenterZ + L.hullThickZ * 0.59 + 0.016 * S);
    animGroup.add(topStripe);
    stripeGeo.dispose();

    // ---- Layer 3: Energy Barrier Core, Flanking Emitter Strips & Hardware Rivets ----
    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, 0.044 * S], [-0.044 * S, 0.088 * S], [0.044 * S, 0.088 * S], [0.088 * S, 0.044 * S],
        [0.088 * S, -0.044 * S], [0.044 * S, -0.088 * S], [-0.044 * S, -0.088 * S], [-0.088 * S, -0.044 * S]
    ], 0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const coreBoss = markNamedPart(makeMesh('shield_core_housing', bossGeo, matTrim));
    coreBoss.position.set(0, L.coreY, L.frontZ + 0.022 * S);
    animGroup.add(coreBoss);
    bossGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.frontZ + 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(1.0, 1.0, 0.55);
    corePivot.add(makeMesh('shield_energy_core', coreGemGeo, matEmissive, false));
    coreGemGeo.dispose();

    const stripGeo = makeRoundedBox(0.020 * S, L.h * 0.16, 0.012 * S, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const eStrip = makeMesh(`shield_emitter_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matEmissive, false);
        eStrip.position.set(sx * L.w * 0.165, L.coreY + 0.02 * S, L.frontZ + 0.024 * S);
        animGroup.add(eStrip);
    }
    stripGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-L.w * 0.34, L.visorY + 0.11 * S], [L.w * 0.34, L.visorY + 0.11 * S],
        [-L.w * 0.34, L.visorY - 0.08 * S], [L.w * 0.34, L.visorY - 0.08 * S],
        [-L.w * 0.30, L.apronY + 0.11 * S], [L.w * 0.30, L.apronY + 0.11 * S],
        [-L.w * 0.24, L.apronY - 0.15 * S], [L.w * 0.24, L.apronY - 0.15 * S]
    ];
    for (const [idx, [bx, by]] of boltCoords.entries()) {
        const bolt = makeMesh(`shield_front_bolt_${idx + 1}`, boltGeo, matTrim);
        bolt.position.set(bx, by, L.frontZ + 0.030 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Asymmetric Hero Accents: Left Comms Antenna Stub (+X) & Right Tactical Strobe Pod (-X)
    const antBaseGeo = makeRoundedBox(0.048 * S, 0.056 * S, 0.054 * S, 0.010 * S, 2, 2.4);
    const antBase = makeMesh('shield_comms_base', antBaseGeo, matChassis);
    antBase.position.set(L.w * 0.27, L.halfH + 0.012 * S, L.hullCenterZ);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antWhipGeo = makeTaperedTube([
        [L.w * 0.27, L.halfH + 0.032 * S, L.hullCenterZ],
        [L.w * 0.285, L.halfH + 0.145 * S, L.hullCenterZ - 0.012 * S],
        [L.w * 0.295, L.halfH + 0.24 * S, L.hullCenterZ - 0.022 * S]
    ], [0.011 * S, 0.008 * S, 0.0045 * S], 8, 8);
    animGroup.add(markNamedPart(makeMesh('shield_comms_antenna', antWhipGeo, matTrim)));
    antWhipGeo.dispose();

    const strobePodGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.4);
    const strobePod = markNamedPart(makeMesh('shield_strobe_pod', strobePodGeo, matChassis));
    strobePod.position.set(-L.w * 0.26, L.halfH + 0.022 * S, L.hullCenterZ + 0.018 * S);
    animGroup.add(strobePod);
    strobePodGeo.dispose();

    const strobeLensGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const strobeLens = makeMesh('shield_strobe_lens', strobeLensGeo, matEmissive, false);
    strobeLens.position.set(-L.w * 0.26, L.halfH + 0.022 * S, L.hullCenterZ + 0.054 * S);
    animGroup.add(strobeLens);
    strobeLensGeo.dispose();

    // ---- Articulated Side Blast Wings (Structure Knob: hasBlastWings) ----
    let wingLOffset = null;
    let wingROffset = null;
    if (L.hasBlastWings) {
        const wingPts = [
            [0, L.wingH * 0.46],
            [L.wingW * 0.88, L.wingH * 0.34],
            [L.wingW, -L.wingH * 0.24],
            [L.wingW * 0.72, -L.wingH * 0.50],
            [0, -L.wingH * 0.48]
        ];
        const wingLeafGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.wingThickZ, 0.010 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.13);
        const wingPtsL = wingPts.map(([px, py]) => [-px, py]).reverse();
        const wingLeafGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPtsL, L.wingThickZ, 0.010 * S, {
            axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
        }), 0.13);
        const knuckleGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.4);
        const wingTrimGeo = makeRoundedBox(L.wingW * 0.56, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.4);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [
                sgn * (L.halfW - 0.012 * S), L.h * 0.02, L.hullCenterZ - 0.006 * S
            ], {
                role: 'blast_wing', order: 'XYZ', axes: ['y'],
                limitsDeg: side === 'l' ? { y: [-45, 20] } : { y: [-20, 45] }
            }));
            const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, sgn * 0.32, 0] });
            if (side === 'l') wingLOffset = wingOff;
            else wingROffset = wingOff;

            const leaf = makeMesh(`shield_wing_leaf_${side}`, side === 'l' ? wingLeafGeoR : wingLeafGeoL, matArmor);
            wingOff.add(leaf);

            for (const sy of [-1, 1]) {
                const kn = makeMesh(`shield_wing_hinge_${side}_${sy > 0 ? 'top' : 'bot'}`, knuckleGeo, matChassis);
                kn.position.set(sgn * 0.008 * S, sy * L.wingH * 0.28, -0.006 * S);
                wingOff.add(kn);
            }

            const wTrim = makeMesh(`shield_wing_stripe_${side}`, wingTrimGeo, matStripe);
            wTrim.position.set(sgn * L.wingW * 0.48, L.wingH * 0.14, L.wingThickZ * 0.5 + 0.006 * S);
            wingOff.add(wTrim);

            makeStrutBetween(`shield_wing_brace_${side}`, [sgn * 0.015 * S, 0, -L.wingThickZ * 0.42], [sgn * L.wingW * 0.55, 0, -L.wingThickZ * 0.32], [0.014 * S, 0.012 * S], matTrim, {
                embed: 0.012 * S, parent: wingOff
            });
        }
        wingLeafGeoR.dispose();
        wingLeafGeoL.dispose();
        knuckleGeo.dispose();
        wingTrimGeo.dispose();
    }

    // ---- Layer 4: Rear Forearm Mount, Ergonomic Grip & Power Cell Pack (-Z Detail) ----
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matEmissive }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    for (const sy of [-1, 1]) {
        const yEnd = sy > 0 ? gripRes.topY - 0.012 * S : gripRes.pommelBottomY + 0.028 * S;
        makeStrutBetween(`shield_grip_bridge_${sy > 0 ? 'top' : 'bot'}`,
            [0, yEnd, 0],
            [0, yEnd + sy * 0.036 * S, L.rearZ + 0.018 * S],
            [0.022 * S, 0.026 * S], matChassis, { embed: 0.015 * S, parent: animGroup }
        );
    }

    // Secondary Offhand Brace Handle & Contoured Forearm Pad
    const offhandGroup = makeGroup('shield_forearm_mount');
    animGroup.add(markNamedPart(offhandGroup));

    const padGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.044 * S, 0.016 * S, 2, 2.5);
    const armPad = makeMesh('shield_forearm_pad', padGeo, matRubber);
    armPad.position.set(-0.14 * S, -0.02 * S, L.rearZ - 0.016 * S);
    offhandGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    for (const [idx, sy] of [-0.11 * S, 0.07 * S].entries()) {
        const strapPts = [
            [-0.21 * S, sy, L.rearZ + 0.008 * S],
            [-0.22 * S, sy, L.rearZ - 0.078 * S],
            [-0.14 * S, sy, L.rearZ - 0.112 * S],
            [-0.06 * S, sy, L.rearZ - 0.078 * S],
            [-0.07 * S, sy, L.rearZ + 0.008 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, [0.016 * S, 0.018 * S, 0.018 * S, 0.018 * S, 0.016 * S], 12, 8, {
            profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0]
        });
        offhandGroup.add(makeMesh(`shield_arm_strap_${idx + 1}`, strapGeo, matGrip));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matTrim);
        buckle.position.set(-0.14 * S, sy, L.rearZ - 0.116 * S);
        offhandGroup.add(buckle);
    }
    buckleGeo.dispose();

    const offBarGeo = makeTaperedTube([
        [-0.18 * S, -0.11 * S, L.rearZ + 0.012 * S],
        [-0.18 * S, -0.09 * S, 0.02 * S],
        [-0.18 * S, 0.05 * S, 0.02 * S],
        [-0.18 * S, 0.07 * S, L.rearZ + 0.012 * S]
    ], 0.017 * S, 12, 8);
    offhandGroup.add(makeMesh('shield_offhand_bar', offBarGeo, matTrim));
    offBarGeo.dispose();

    // Rear Power Cell Housing & Cooling Ribs (-Z Upper & Lower Spine)
    const packGeo = makeRecessedPanel(L.w * 0.56, L.h * 0.20, 0.058 * S, 0.024 * S, 0.016 * S, 0.010 * S, { face: '-z' });
    const rearPack = markNamedPart(makeMesh('shield_rear_power_pack', packGeo, matChassis));
    rearPack.position.set(0, L.visorY + 0.01 * S, L.rearZ - 0.022 * S);
    animGroup.add(rearPack);
    packGeo.dispose();

    const rearLedGeo = makeRoundedBox(L.w * 0.24, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const rearLed = makeMesh('shield_rear_status_led', rearLedGeo, matEmissive, false);
    rearLed.position.set(0, L.visorY + 0.068 * S, L.rearZ - 0.050 * S);
    animGroup.add(rearLed);
    rearLedGeo.dispose();

    const ribGeo = makeRoundedBox(L.w * 0.44, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`shield_rear_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(0, L.apronY + (0.08 - i * 0.078) * S, L.rearZ - 0.012 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- Layer 5: 512px Front Tactical Heraldry Decal & 256px Rear Telemetry Decal ----
    const frontDecalMat = makeCanvasDecal('mat_shield_front_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);

        ctx2d.fillStyle = pal.stripe;
        for (let i = 0; i < 5; i++) {
            const x0 = 42 + i * 88;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h - 46);
            ctx2d.lineTo(x0 + 42, h - 46);
            ctx2d.lineTo(x0 + 66, h - 102);
            ctx2d.lineTo(x0 + 24, h - 102);
            ctx2d.closePath();
            ctx2d.fill();
        }

        ctx2d.fillStyle = pal.chassis;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 62);
        ctx2d.lineTo(w * 0.78, 138);
        ctx2d.lineTo(w * 0.5, 290);
        ctx2d.lineTo(w * 0.22, 138);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AEGIS-09', w * 0.5, 368, w - 88);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('shield_front_emblem', apronMesh, frontDecalMat, [L.w * 0.50, L.h * 0.25], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearDecalMat = makeCanvasDecal('mat_shield_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SHIELD OK', w * 0.5, h * 0.44, w - 32);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(36, h * 0.62, w - 72, 22);
    }, { width: 256, height: 128, roughness: 0.22, metalness: 0.10, transparent: false });
    mountSurfaceDecal('shield_rear_telemetry', rearPack, rearDecalMat, [L.w * 0.34, L.h * 0.09], {
        face: '-z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // ---- Sockets & Analytical Colliders ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('grip_offhand', animGroup, [-0.18 * S, -0.02 * S, 0.02 * S], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.coreY, L.frontZ + 0.07 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider(hullMesh, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });
    if (wingLOffset && wingROffset) {
        addAutoCollider(wingLOffset, { name: 'col_shield_wing_l', type: 'box', parentNode: wingLOffset, layer: 'equipment' });
        addAutoCollider(wingROffset, { name: 'col_shield_wing_r', type: 'box', parentNode: wingROffset, layer: 'equipment' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}