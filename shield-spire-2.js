// Asset: shield_spire | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Role: Rotary defensive energy spire with tapered bastion shaft, radial shield buttresses, and levitating gyro-crystal emitter.
// Rig: rotary_mechanism (turret_yaw_pivot -> core_pivot + ring_outer_pivot) | Align: bottom-only

export const meta = {
    id: 'shield_spire',
    name: 'Shield Spire',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_tower', 'shield_emitter', 'rotating_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower_defense', 'shield', 'spire', 'pylon', 'defense', 'energy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cobalt', options: ['aegis_cobalt', 'citadel_gold', 'obsidian_plasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        buttressCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasRelayAndHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aegis Cobalt Spire',
            values: { colorway: 'aegis_cobalt', accentColor: '', spireHeight: 5.6, buttressCount: 4, hasRelayAndHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tri-Pylon',
            values: { colorway: 'aegis_cobalt', accentColor: '', spireHeight: 4.8, buttressCount: 3, hasRelayAndHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Bastion',
            values: { colorway: 'citadel_gold', accentColor: '', spireHeight: 6.4, buttressCount: 4, hasRelayAndHalo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Overcharged Night Spire',
            values: { colorway: 'obsidian_plasma', accentColor: '#00E5FF', spireHeight: 6.0, buttressCount: 4, hasRelayAndHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tri-Fin Gold Sentinel',
            values: { colorway: 'citadel_gold', accentColor: '#FF9E2C', spireHeight: 5.2, buttressCount: 3, hasRelayAndHalo: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['plasma_cannon_turret', 'aegis_barricade_wall', 'power_conduit_pylon', 'radar_sensor_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cobalt', 'citadel_gold', 'obsidian_plasma'], 'aegis_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 4.8, 6.4, 5.6);
    const buttressCount = clampInt(options.buttressCount, 3, 4, 4);
    const hasRelayAndHalo = options.hasRelayAndHalo !== undefined ? Boolean(options.hasRelayAndHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, buttressCount, hasRelayAndHalo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aegis_cobalt: {
            stone: '#6D7684',
            armor: '#2F6FD6',
            trim: '#3C4656',
            brass: '#D4A24C',
            steel: '#B4C2D2',
            glow: '#00E5FF',
            crystal: '#8FD3F4'
        },
        citadel_gold: {
            stone: '#7A7872',
            armor: '#D8CFC0',
            trim: '#464C58',
            brass: '#D9A443',
            steel: '#B8C4D0',
            glow: '#FF9E2C',
            crystal: '#FFE0A3'
        },
        obsidian_plasma: {
            stone: '#525964',
            armor: '#363E4D',
            trim: '#262B35',
            brass: '#C98F42',
            steel: '#9AA8B8',
            glow: '#FF3B6B',
            crystal: '#FF94B2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = spireHeight * S;
    const plinthH = 0.42 * S;
    const shaftBotY = plinthH - 0.03 * S;
    const shaftH = totalH * 0.56;
    const shaftTopY = shaftBotY + shaftH;
    const yawPivotY = shaftTopY + 0.06 * S;
    const coreLocalY = 0.82 * S;
    const coreH = 0.92 * S;
    const crownTopLocalY = coreLocalY + coreH * 0.65 + 0.28 * S;

    const L = strictLayout({
        S,
        totalH,
        plinthH,
        rPlinthBot: 1.62 * S,
        rPlinthTop: 1.44 * S,
        rPlinthStep: 1.24 * S,
        shaftBotY,
        shaftH,
        shaftTopY,
        rShaftBot: 0.98 * S,
        rShaftWaist: 0.64 * S,
        rShaftTop: 0.78 * S,
        yawPivotY,
        rCrownBase: 0.86 * S,
        coreLocalY,
        coreH,
        rCore: 0.30 * S,
        rHalo: 1.02 * S,
        crownTopLocalY,
        buttressCount,
        hasRelayAndHalo
    });

    const matStone = makeMat('mat_spire_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_spire_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_spire_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.66,
        metalness: 0.14,
        microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_spire_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_spire_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_spire_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.40,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 2
    });
    const matEmissive = makeMat('mat_spire_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matEmissive, {
        pulseHz: 0.85,
        pulseAmpRange: [0.82, 1.18]
    });

    const badgeMat = makeCanvasDecal('mat_spire_shield_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.lineWidth = w * 0.045;
        ctx2d.strokeStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.armor;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rad * 0.58);
        ctx2d.lineTo(cx + rad * 0.44, cy - rad * 0.34);
        ctx2d.lineTo(cx + rad * 0.36, cy + rad * 0.20);
        ctx2d.lineTo(cx, cy + rad * 0.56);
        ctx2d.lineTo(cx - rad * 0.36, cy + rad * 0.20);
        ctx2d.lineTo(cx - rad * 0.44, cy - rad * 0.34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.028;
        ctx2d.strokeStyle = glowHex;
        ctx2d.stroke();

        ctx2d.fillStyle = glowHex;
        ctx2d.font = `700 ${Math.round(w * 0.14)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS', cx, cy + rad * 0.02, w * 0.48);
    }, {
        width: 512,
        height: 512,
        roughness: 0.32,
        metalness: 0.20,
        clipCircle: true,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_stone) matByName.mat_spire_stone.color.set(p.stone);
        if (matByName.mat_spire_armor) matByName.mat_spire_armor.color.set(p.armor);
        if (matByName.mat_spire_trim) matByName.mat_spire_trim.color.set(p.trim);
        if (matByName.mat_spire_brass) matByName.mat_spire_brass.color.set(p.brass);
        if (matByName.mat_spire_steel) matByName.mat_spire_steel.color.set(p.steel);
        if (matByName.mat_spire_crystal) matByName.mat_spire_crystal.color.set(p.crystal);
        if (matByName.mat_spire_emissive) {
            matByName.mat_spire_emissive.color.set(g);
            setDayEmissive(matByName.mat_spire_emissive, g, 0.38);
            setNightEmissive(matByName.mat_spire_emissive, g, 1.55);
        }
        if (matByName.mat_spire_shield_badge) {
            setDayEmissive(matByName.mat_spire_shield_badge, g, 0.12);
            setNightEmissive(matByName.mat_spire_shield_badge, g, 0.55);
        }
    });

    // ---- 1. Stepped Octagonal Bastion Plinth ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.42],
        [L.rPlinthTop, L.plinthH * 0.72],
        [L.rPlinthTop, L.plinthH * 0.88],
        [L.rPlinthStep, L.plinthH],
        [0, L.plinthH]
    ], 8, null, 28));
    const plinthMesh = markNamedPart(makeMesh('spire_plinth', plinthGeo, matStone));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const plinthRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthStep - 0.04 * S, 0],
        [L.rPlinthStep - 0.04 * S, 0.10 * S],
        [L.rShaftBot + 0.12 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 16, null, 30));
    const plinthRing = makeMesh('spire_plinth_collar', plinthRingGeo, matTrim);
    plinthRing.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(plinthRing);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.24 * S, 0.04 * S, 2, 2.4, 0.84));
    const bollardCapGeo = makeRoundedBox(0.16 * S, 0.07 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const dist = L.rPlinthTop - 0.24 * S;
        const bx = Math.sin(ang) * dist;
        const bz = Math.cos(ang) * dist;
        const bollard = makeMesh(`plinth_bollard_${i + 1}`, bollardGeo, matTrim);
        bollard.position.set(bx, L.plinthH + 0.08 * S, bz);
        bollard.rotation.y = ang;
        const cap = makeMesh(`plinth_bollard_cap_${i + 1}`, bollardCapGeo, matBrass);
        cap.position.set(bx, L.plinthH + 0.25 * S, bz);
        cap.rotation.y = ang;
        animGroup.add(bollard, cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // ---- 2. Tapered Reinforced Spire Shaft & Compression Collars ----
    const shaftSegs = lodSeg(16, 12);
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.96, L.shaftH * 0.18],
        [L.rShaftWaist, L.shaftH * 0.56],
        [L.rShaftWaist * 1.04, L.shaftH * 0.74],
        [L.rShaftTop, L.shaftH * 0.92],
        [L.rShaftTop * 0.94, L.shaftH],
        [0, L.shaftH]
    ], shaftSegs, null, 34));
    const shaftMesh = markNamedPart(makeMesh('spire_main_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBotY, 0);
    animGroup.add(shaftMesh);

    const collarLowerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot * 0.99, 0],
        [L.rShaftBot * 1.03, 0.08 * S],
        [L.rShaftBot * 1.03, 0.20 * S],
        [L.rShaftBot * 0.96, 0.26 * S],
        [0, 0.26 * S]
    ], shaftSegs, null, 28));
    const collarLower = makeMesh('spire_collar_lower', collarLowerGeo, matTrim);
    collarLower.position.set(0, L.shaftBotY + L.shaftH * 0.14, 0);
    animGroup.add(collarLower);

    const collarMidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftWaist + 0.04 * S, 0],
        [L.rShaftWaist + 0.08 * S, 0.07 * S],
        [L.rShaftWaist + 0.08 * S, 0.17 * S],
        [L.rShaftWaist + 0.04 * S, 0.24 * S],
        [0, 0.24 * S]
    ], shaftSegs, null, 28));
    const collarMid = makeMesh('spire_collar_mid', collarMidGeo, matBrass);
    collarMid.position.set(0, L.shaftBotY + L.shaftH * 0.52, 0);
    animGroup.add(collarMid);

    const collarUpperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop + 0.03 * S, 0],
        [L.rShaftTop + 0.10 * S, 0.10 * S],
        [L.rShaftTop + 0.10 * S, 0.24 * S],
        [L.rCrownBase, 0.30 * S],
        [0, 0.30 * S]
    ], shaftSegs, null, 28));
    const collarUpper = markNamedPart(makeMesh('spire_slew_collar', collarUpperGeo, matSteel));
    collarUpper.position.set(0, L.shaftTopY - 0.22 * S, 0);
    animGroup.add(collarUpper);

    // ---- 3. Front Armored Hatch (+Z) & Rear Cooling Louvers (-Z) ----
    const hatchY = L.shaftBotY + L.shaftH * 0.34;
    const rShaftAtHatch = L.rShaftBot * 0.85;
    const hatchHousing = markNamedPart(makeMesh(
        'spire_front_hatch',
        makeRecessedPanel(0.76 * S, 0.92 * S, 0.28 * S, 0.09 * S, 0.12 * S, 0.025 * S),
        matTrim
    ));
    hatchHousing.position.set(0, hatchY, rShaftAtHatch + 0.04 * S);
    animGroup.add(hatchHousing);

    mountSurfaceDecal('spire_front_emblem', hatchHousing, badgeMat, [0.46 * S, 0.46 * S], {
        face: '+z',
        shape: 'circle',
        insideRecess: true,
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    const hatchVisor = makeMesh('spire_hatch_brow', makeRoundedBox(0.84 * S, 0.12 * S, 0.26 * S, 0.03 * S, 2, 2.4), matBrass);
    hatchVisor.position.set(0, hatchY + 0.48 * S, rShaftAtHatch + 0.09 * S);
    hatchVisor.rotation.x = 0.22;
    animGroup.add(hatchVisor);

    const rearVent = markNamedPart(makeMesh(
        'spire_rear_exhaust_vent',
        makeRecessedPanel(0.68 * S, 0.78 * S, 0.24 * S, 0.08 * S, 0.11 * S, 0.02 * S),
        matTrim
    ));
    rearVent.position.set(0, hatchY + 0.12 * S, -(rShaftAtHatch + 0.03 * S));
    rearVent.rotation.y = Math.PI;
    animGroup.add(rearVent);

    const louverGeo = makeRoundedBox(0.46 * S, 0.06 * S, 0.12 * S, 0.015 * S, 1, 2.5);
    for (let lv = 0; lv < 3; lv++) {
        const louver = makeMesh(`rear_vent_louver_${lv + 1}`, louverGeo, matSteel);
        louver.position.set(0, hatchY - 0.06 * S + lv * 0.18 * S, -(rShaftAtHatch + 0.09 * S));
        louver.rotation.x = -0.35;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `rear_heatsink_pipe_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.44 * S, L.plinthH + 0.10 * S, -(L.rShaftBot * 0.92)],
            [sx * 0.36 * S, L.shaftBotY + L.shaftH * 0.72, -(L.rShaftWaist * 0.98)],
            [0.045 * S, 0.038 * S],
            matBrass,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    // ---- 4. Radial Shield Buttress Fins & Capacitor Pylons ----
    const finPts = [
        [0, 0],
        [0.62 * S, 0],
        [0.54 * S, L.shaftH * 0.28],
        [0.34 * S, L.shaftH * 0.72],
        [0.18 * S, L.shaftH * 0.84],
        [0, L.shaftH * 0.84]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.22 * S, 0.032 * S, {
        axis: 'x',
        cornerRadius: 0.04 * S,
        bevelSegments: 2
    }));
    const capPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.32 * S, 0.04 * S, 2, 2.4));
    const capGemGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    const rivetGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.042 * S, 0.022 * S],
        [0.026 * S, 0.038 * S],
        [0, 0.038 * S]
    ], 8);

    const startAngle = L.buttressCount === 4 ? Math.PI * 0.25 : Math.PI / 3;
    for (let i = 0; i < L.buttressCount; i++) {
        const ang = startAngle + (i * Math.PI * 2) / L.buttressCount;
        const finGroup = new THREE.Group();
        finGroup.name = `buttress_unit_${i + 1}`;
        finGroup.rotation.y = ang;
        animGroup.add(finGroup);

        const finMesh = markNamedPart(makeMesh(`spire_buttress_${i + 1}`, finGeo, matArmor));
        finMesh.position.set(0, L.shaftBotY - 0.02 * S, L.rShaftWaist * 0.84);
        finGroup.add(finMesh);

        const capPod = makeMesh(`buttress_cap_${i + 1}`, capPodGeo, matBrass);
        capPod.position.set(0, L.shaftBotY + L.shaftH * 0.83, L.rShaftWaist * 0.84 + 0.16 * S);
        finGroup.add(capPod);

        const capGem = makeMesh(`buttress_node_${i + 1}`, capGemGeo, matEmissive, false);
        capGem.position.set(0, L.shaftBotY + L.shaftH * 0.90, L.rShaftWaist * 0.84 + 0.18 * S);
        finGroup.add(capGem);

        makeStrutBetween(
            `buttress_brace_${i + 1}`,
            [0, L.shaftBotY + L.shaftH * 0.24, L.rShaftWaist * 0.84 + 0.50 * S],
            [0, L.shaftBotY + L.shaftH * 0.68, L.rShaftWaist * 0.84 + 0.30 * S],
            0.038 * S,
            matSteel,
            { parent: finGroup, embed: 0.035 * S }
        );

        for (const sx of [-1, 1]) {
            const rivet = makeMesh(`buttress_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rivet.position.set(sx * 0.115 * S, L.shaftBotY + L.shaftH * 0.42, L.rShaftWaist * 0.84 + 0.26 * S);
            rivet.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            finGroup.add(rivet);
        }
    }
    finGeo.dispose();
    capPodGeo.dispose();
    capGemGeo.dispose();
    rivetGeo.dispose();

    // ---- 5. Hero Asymmetric Side Power Relay (Strictly Below Yaw Sweep Plane) ----
    if (L.hasRelayAndHalo) {
        const relayX = L.rShaftBot + 0.16 * S;
        const relayY = L.plinthH + 0.52 * S;
        const relayBox = markNamedPart(makeMesh(
            'side_power_relay',
            makeRoundedBox(0.42 * S, 0.72 * S, 0.54 * S, 0.05 * S, 2, 2.45),
            matTrim
        ));
        relayBox.position.set(relayX, relayY, 0.06 * S);
        animGroup.add(relayBox);

        const relayDial = makeMesh(
            'side_relay_panel',
            makeRecessedPanel(0.14 * S, 0.42 * S, 0.36 * S, 0.05 * S, 0.06 * S, 0.015 * S, { upAxis: '+x' }),
            matBrass
        );
        relayDial.position.set(relayX + 0.18 * S, relayY + 0.04 * S, 0.06 * S);
        animGroup.add(relayDial);

        const relayLamp = makeMesh('side_relay_indicator', makeRoundedBox(0.06 * S, 0.14 * S, 0.18 * S, 0.015 * S, 1, 2.5), matEmissive, false);
        relayLamp.position.set(relayX + 0.22 * S, relayY + 0.04 * S, 0.06 * S);
        animGroup.add(relayLamp);

        makeStrutBetween(
            'side_relay_mount_foot',
            [relayX, L.plinthH - 0.02 * S, 0.06 * S],
            [relayX, relayY - 0.32 * S, 0.06 * S],
            0.09 * S,
            matSteel,
            { parent: animGroup, embed: 0.04 * S }
        );

        const conduitPts = [
            [relayX - 0.04 * S, relayY + 0.34 * S, 0.06 * S],
            [relayX + 0.02 * S, relayY + 0.88 * S, 0.06 * S],
            [L.rShaftWaist + 0.22 * S, L.shaftBotY + L.shaftH * 0.62, 0.04 * S],
            [L.rShaftWaist - 0.04 * S, L.shaftBotY + L.shaftH * 0.68, 0.02 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.048 * S, 14, 10, { profile: 'round', capEnds: true });
        const conduitMesh = markNamedPart(makeMesh('side_relay_conduit', conduitGeo, matBrass));
        animGroup.add(conduitMesh);
    }

    // ---- 6. Rotary Emitter Crown (turret_yaw_pivot) ----
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });

    const crownDeckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCrownBase, 0],
        [L.rCrownBase * 1.06, 0.14 * S],
        [L.rCrownBase * 0.96, 0.26 * S],
        [L.rCrownBase * 0.62, 0.32 * S],
        [0, 0.32 * S]
    ], shaftSegs, null, 28));
    const crownDeck = markNamedPart(makeMesh('emitter_crown_deck', crownDeckGeo, matTrim));
    turretYawPivot.add(crownDeck);

    const emitterWellGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0],
        [0.42 * S, 0.08 * S],
        [0.36 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 12);
    const emitterWell = makeMesh('emitter_focus_well', emitterWellGeo, matEmissive, false);
    emitterWell.position.set(0, 0.26 * S, 0);
    turretYawPivot.add(emitterWell);

    const petalPts = [
        [0, 0],
        [0.24 * S, 0.02 * S],
        [0.42 * S, 0.42 * S],
        [0.34 * S, 0.96 * S],
        [0.10 * S, 1.38 * S],
        [-0.04 * S, 1.30 * S],
        [0.16 * S, 0.86 * S],
        [0.18 * S, 0.38 * S],
        [0, 0.14 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.20 * S, 0.026 * S, {
        axis: 'x',
        cornerRadius: 0.03 * S,
        bevelSegments: 2
    }));
    const petalTipGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.12 * S, 0.025 * S, 1, 2.4);

    for (let p = 0; p < L.buttressCount; p++) {
        const ang = (p * Math.PI * 2) / L.buttressCount;
        const pGroup = new THREE.Group();
        pGroup.name = `emitter_petal_arm_${p + 1}`;
        pGroup.rotation.y = ang;
        turretYawPivot.add(pGroup);

        const petal = markNamedPart(makeMesh(`emitter_petal_${p + 1}`, petalGeo, matArmor));
        petal.position.set(0, 0.16 * S, L.rCrownBase * 0.62);
        pGroup.add(petal);

        const tip = makeMesh(`emitter_petal_tip_${p + 1}`, petalTipGeo, matBrass);
        tip.position.set(0, 1.38 * S, L.rCrownBase * 0.62 + 0.12 * S);
        tip.rotation.x = -0.34;
        pGroup.add(tip);

        const innerStrip = makeMesh(`emitter_petal_glow_${p + 1}`, makeRoundedBox(0.08 * S, 0.42 * S, 0.05 * S, 0.015 * S, 1, 2.5), matEmissive, false);
        innerStrip.position.set(0, 0.92 * S, L.rCrownBase * 0.62 + 0.13 * S);
        innerStrip.rotation.x = -0.22;
        pGroup.add(innerStrip);
    }
    petalGeo.dispose();
    petalTipGeo.dispose();

    // ---- 7. Standard Energy Core (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.7 }
    });

    const corePrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.48],
        [L.rCore * 0.72, -L.coreH * 0.14],
        [L.rCore * 0.82, L.coreH * 0.08],
        [L.rCore * 0.56, L.coreH * 0.34],
        [0, L.coreH * 0.52]
    ], 6)));
    const corePrism = markNamedPart(makeMesh('core_crystal_prism', corePrismGeo, matEmissive, false));
    corePrism.userData.allowFloat = true;
    corePivot.add(corePrism);

    const coreShellGeo = makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.56],
        [L.rCore * 1.06, -L.coreH * 0.16],
        [L.rCore * 1.14, L.coreH * 0.10],
        [L.rCore * 0.78, L.coreH * 0.38],
        [0, L.coreH * 0.60]
    ], 6));
    const coreShell = markNamedPart(makeMesh('core_crystal_shell', coreShellGeo, matCrystal, false));
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);

    const polarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCore * 0.54, 0],
        [L.rCore * 0.32, 0.12 * S],
        [0, 0.16 * S]
    ], 6));
    const topCap = makeMesh('core_polar_cap_top', polarCapGeo, matBrass);
    topCap.position.set(0, L.coreH * 0.48, 0);
    topCap.userData.allowFloat = true;
    const botCap = makeMesh('core_polar_cap_bot', polarCapGeo, matBrass);
    botCap.position.set(0, -L.coreH * 0.46, 0);
    botCap.rotation.x = Math.PI;
    botCap.userData.allowFloat = true;
    corePivot.add(topCap, botCap);
    polarCapGeo.dispose();

    // ---- 8. Gyroscopic Shield Emitter Halo (ring_outer_pivot) ----
    if (L.hasRelayAndHalo) {
        const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -14, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.34, 0, 0.16] });

        const ringSegs = lodSeg(24, 16);
        const haloPts = [];
        for (let k = 0; k < ringSegs; k++) {
            const a = (k / ringSegs) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.058 * S, ringSegs, 8, {
            profile: 'd_trim',
            aspect: 1.35,
            closed: true,
            normalHint: [0, 1, 0]
        }));
        const haloRing = markNamedPart(makeMesh('emitter_halo_ring', haloGeo, matSteel));
        haloRing.userData.allowFloat = true;
        ringOffset.add(haloRing);

        const haloNodeGeo = makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.4);
        const haloTipGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.4);
        for (let n = 0; n < 4; n++) {
            const a = (n * Math.PI * 0.5);
            const nx = Math.cos(a) * L.rHalo;
            const nz = Math.sin(a) * L.rHalo;
            const hNode = makeMesh(`emitter_halo_node_${n + 1}`, haloNodeGeo, matBrass);
            hNode.position.set(nx, 0, nz);
            hNode.rotation.y = -a;
            hNode.userData.allowFloat = true;
            const hTip = makeMesh(`emitter_halo_glow_${n + 1}`, haloTipGeo, matEmissive, false);
            hTip.position.set(nx * 1.07, 0, nz * 1.07);
            hTip.rotation.y = -a;
            hTip.userData.allowFloat = true;
            ringOffset.add(hNode, hTip);
        }
        haloNodeGeo.dispose();
        haloTipGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthBot + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.crownTopLocalY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', corePivot, [0, L.coreH * 0.62, 0], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.rShaftBot + 0.06 * S), L.plinthH + 0.48 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthMesh, { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMesh, { name: 'col_spire_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_spire_crown', type: 'sphere', parentNode: turretYawPivot, layer: 'mechanism' });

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