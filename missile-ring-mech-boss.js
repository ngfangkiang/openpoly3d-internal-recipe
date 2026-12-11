// Asset: missile_ring_mech_boss | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (4-leg articulated boss + rotating missile ring + siege turret)

export const meta = {
    id: 'missile_ring_mech_boss',
    name: 'Missile Ring Mech Boss',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'boss_enemy'],
    sceneTags: ['mech', 'boss', 'missile', 'walker', 'scifi', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'arctic_titan', 'tactical_olive', 'hazard_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        missilePodCount: { type: 'select', group: 'structure', default: '6', options: ['4', '6', '8'] },
        hasArmorShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Overlord Salvo', values: { colorway: 'obsidian_crimson', accentColor: '', ringSpan: 1.0, missilePodCount: '6', hasArmorShields: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Striker', values: { colorway: 'tactical_olive', accentColor: '', ringSpan: 0.85, missilePodCount: '4', hasArmorShields: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Omega Siege Boss', values: { colorway: 'hazard_gold', accentColor: '', ringSpan: 1.2, missilePodCount: '8', hasArmorShields: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Barrage', values: { colorway: 'arctic_titan', accentColor: '#00E5FF', ringSpan: 1.05, missilePodCount: '6', hasArmorShields: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Ring Skirmisher', values: { colorway: 'arctic_titan', accentColor: '#FF9E2C', ringSpan: 1.15, missilePodCount: '8', hasArmorShields: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['homing_micro_missile', 'boss_arena_hex_pad', 'mech_repair_gantry', 'plasma_shield_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'arctic_titan', 'tactical_olive', 'hazard_gold'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringSpan = clamp(options.ringSpan, 0.85, 1.2, 1.0);
    const missilePodCountStr = pick(String(options.missilePodCount ?? '6'), ['4', '6', '8'], '6');
    const podCount = parseInt(missilePodCountStr, 10);
    const hasArmorShields = options.hasArmorShields !== undefined ? Boolean(options.hasArmorShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        ringSpan,
        missilePodCount: missilePodCountStr,
        hasArmorShields,
        nightMode,
        scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16B_combat_walker_mech',
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_crimson: { armor: '#343A46', trim: '#B8333D', frame: '#232730', chrome: '#C0CCD8', warhead: '#D93B48', glow: '#FF3B6B' },
        arctic_titan: { armor: '#DCE4EC', trim: '#2F6FD6', frame: '#343C48', chrome: '#CAD6E2', warhead: '#E0523C', glow: '#00E5FF' },
        tactical_olive: { armor: '#556B45', trim: '#D4A24C', frame: '#2B313B', chrome: '#B8C4D0', warhead: '#C93B4B', glow: '#FF9E2C' },
        hazard_gold: { armor: '#D4A24C', trim: '#2E333B', frame: '#252932', chrome: '#CBD5E1', warhead: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ringSpan,
        podCount,
        hasArmorShields,
        hipY: 1.18 * S,
        hullW: 1.28 * S,
        hullH: 0.48 * S,
        hullD: 1.38 * S,
        rCoxa: 0.68 * S,
        rKnee: 1.24 * S * ringSpan,
        rFoot: 1.66 * S * ringSpan,
        ringY: 0.28 * S,
        rCollar: 0.46 * S,
        rRingInner: 0.94 * S * ringSpan,
        rRingOuter: 1.16 * S * ringSpan,
        ringH: 0.16 * S,
        slewY: 0.54 * S,
        turretY: 0.62 * S,
        turretW: 0.86 * S,
        turretH: 0.38 * S,
        turretD: 0.96 * S,
        barrelLen: 1.28 * S,
        barrelSpreadX: 0.16 * S
    });

    const matArmor = makeMat('mat_boss_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.25,
        metalness: 0.28,
        hdrMetalness: 0.56,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_boss_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.32,
        hdrMetalness: 0.62,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_boss_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_boss_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_boss_rubber', 'secondary_trim', {
        color: '#262A30',
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matWarhead = makeMat('mat_boss_warhead', 'cloth_accent', {
        color: pal.warhead,
        roughness: 0.30,
        metalness: 0.22
    });
    const matGlass = makeMat('mat_boss_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matGlow = makeMat('mat_boss_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalUnit = makeCanvasDecal('mat_boss_unit_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(28, 128, w - 56, 256);
        ctx.fillStyle = '#F5B82E';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(40 + i * 54, 128);
            ctx.lineTo(70 + i * 54, 128);
            ctx.lineTo(44 + i * 54, 174);
            ctx.lineTo(14 + i * 54, 174);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#E8EEF5';
        ctx.lineWidth = 8;
        ctx.strokeRect(32, 132, w - 64, 248);
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOSS-09', w * 0.5, 272, w - 96);
        ctx.fillStyle = '#FF5544';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('SALVO RING ACTIVE', w * 0.5, 344, w - 104);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.10 });

    const matDecalWarning = makeCanvasDecal('mat_boss_warning_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F5B82E';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w - 52, h - 56);
        ctx.lineTo(52, h - 56);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 18;
        ctx.strokeStyle = '#1E222A';
        ctx.stroke();
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 210px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.62, 160);
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boss_armor) matByName.mat_boss_armor.color.set(p.armor);
        if (matByName.mat_boss_trim) matByName.mat_boss_trim.color.set(p.trim);
        if (matByName.mat_boss_frame) matByName.mat_boss_frame.color.set(p.frame);
        if (matByName.mat_boss_chrome) matByName.mat_boss_chrome.color.set(p.chrome);
        if (matByName.mat_boss_warhead) matByName.mat_boss_warhead.color.set(p.warhead);
        if (matByName.mat_boss_glow) {
            matByName.mat_boss_glow.color.set(g);
            setDayEmissive(matByName.mat_boss_glow, g, 0.45);
            setNightEmissive(matByName.mat_boss_glow, g, 1.65);
        }
    });

    // ---- 1. Boss Main Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-10, 10], y: [-14, 14], z: [-10, 10] }
    }));

    const hullMesh = markNamedPart(makeMesh(
        'boss_main_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.065 * S, 2, 2.55), 0.12),
        matArmor
    ));
    chassisPivot.add(hullMesh);

    const upperDeck = makeMesh(
        'boss_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.09 * S, L.hullD * 0.84, 0.03 * S, 2, 2.55), 0.10),
        matTrim
    );
    upperDeck.position.set(0, L.hullH * 0.5 + 0.025 * S, 0);
    chassisPivot.add(upperDeck);

    const bellyPlate = makeMesh(
        'boss_belly_keel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.72, 0.14 * S, L.hullD * 0.78, 0.035 * S, 2, 2.5), 0.08),
        matFrame
    );
    bellyPlate.position.set(0, -L.hullH * 0.5 - 0.04 * S, 0);
    chassisPivot.add(bellyPlate);

    // Front recessed chest energy core (boss weakpoint)
    const coreBay = makeMesh(
        'boss_core_bay',
        makeRecessedPanel(0.46 * S, 0.24 * S, 0.14 * S, 0.035 * S, 0.06 * S, 0.012 * S),
        matFrame
    );
    coreBay.position.set(0, 0.02 * S, L.hullD * 0.5 + 0.01 * S);
    chassisPivot.add(coreBay);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, 0.02 * S, L.hullD * 0.5 + 0.02 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.05 * S], [0.095 * S, -0.02 * S], [0.115 * S, 0.02 * S], [0.075 * S, 0.06 * S], [0, 0.07 * S]
    ], lodSeg(12, 8));
    coreGeo.rotateX(Math.PI * 0.5);
    const coreCrystal = makeMesh('boss_reactor_core', coreGeo, matGlow, false);
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, 0.03 * S], [0.13 * S, 0.045 * S], [0.11 * S, 0.082 * S], [0, 0.09 * S]
    ], lodSeg(14, 10));
    coreLensGeo.rotateX(Math.PI * 0.5);
    const coreLens = makeMesh('boss_core_lens', coreLensGeo, matGlass, false);
    coreLens.position.set(0, 0.02 * S, L.hullD * 0.5 + 0.02 * S);
    chassisPivot.add(coreLens);
    coreLensGeo.dispose();

    // Rear twin reactor exhaust vents + cooling fins (back_34 polish)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(
            `rear_reactor_vent_${tag}`,
            makeRecessedPanel(0.32 * S, 0.22 * S, 0.14 * S, 0.03 * S, 0.06 * S, 0.01 * S),
            matFrame
        );
        vent.rotation.y = Math.PI;
        vent.position.set(sgn * 0.28 * S, 0.02 * S, -L.hullD * 0.5 - 0.01 * S);
        chassisPivot.add(vent);

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.11 * S, 0.08 * S], [0.075 * S, 0.09 * S], [0, 0.05 * S]
        ], lodSeg(12, 8));
        nozzleGeo.rotateX(-Math.PI * 0.5);
        const nozzle = makeMesh(`rear_thruster_nozzle_${tag}`, nozzleGeo, matGlow, false);
        nozzle.position.set(sgn * 0.28 * S, 0.02 * S, -L.hullD * 0.5 - 0.04 * S);
        chassisPivot.add(nozzle);
        nozzleGeo.dispose();

        const fin = makeMesh(
            `rear_heatsink_fin_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.26 * S, 0.18 * S, 0.012 * S, 2, 2.5), 0.10),
            matTrim
        );
        fin.position.set(sgn * 0.52 * S, 0.04 * S, -L.hullD * 0.5 - 0.04 * S);
        chassisPivot.add(fin);

        addSocket(`thruster_fx_${idx + 1}`, chassisPivot, [sgn * 0.28 * S, 0.02 * S, -L.hullD * 0.5 - 0.14 * S], [0, Math.PI, 0], {
            accepts: ['vfx_thruster']
        });
    }

    if (L.hasArmorShields) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const skirt = makeMesh(
                `hull_reactive_skirt_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.28 * S, 0.62 * S, 0.022 * S, 2, 2.55), 0.12),
                matTrim
            );
            skirt.position.set(sgn * (L.hullW * 0.5 + 0.04 * S), -0.02 * S, 0);
            chassisPivot.add(skirt);
        }
    }

    // ---- 2. Four Heavy Articulated Boss Walker Legs + Hydraulic Pistons ----
    let sampleLegLen = 1.25 * S;
    const legAngles = [
        ['l', 1, 44],
        ['l', 2, 136],
        ['r', 1, -44],
        ['r', 2, -136]
    ];
    for (const [side, idx, degA] of legAngles) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.06 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.26 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + 0.075 * S, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(
            `coxa_housing_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.55), 0.10),
            matFrame
        );
        leg.coxaPivot.add(coxaHousing);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.10 * S, 0.085 * S], matFrame, {
            parent: leg.femurHost
        });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(
            `femur_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, leg.femurLength * 0.74, 0.035 * S, 2, 2.55), 0.12),
            matArmor
        );
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.045 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeDrumGeo = makeLatheProfile([
            [0, -0.11 * S], [0.11 * S, -0.11 * S], [0.11 * S, 0.11 * S], [0, 0.11 * S]
        ], lodSeg(12, 8));
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}${idx}`, kneeDrumGeo, matFrame);
        leg.kneePivot.add(kneeDrum);
        kneeDrumGeo.dispose();

        const kneeGuard = makeMesh(
            `knee_guard_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.038 * S, 2, 2.55), 0.12),
            matTrim
        );
        kneeGuard.position.set(0, 0.05 * S, 0.05 * S);
        leg.kneePivot.add(kneeGuard);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.085 * S, 0.062 * S], matFrame, {
            parent: leg.kneePivot
        });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaArmor = makeMesh(
            `tibia_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, leg.tibiaLength * 0.58, 0.19 * S, 0.03 * S, 2, 2.55), 0.12),
            matArmor
        );
        tibiaArmor.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5, leg.footEndLocal[2] * 0.5 + 0.055 * S);
        tibiaArmor.rotation.x = -tibiaTilt;
        leg.kneePivot.add(tibiaArmor);

        const footCore = makeMesh(
            `foot_pad_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.36 * S, 0.03 * S, 2, 2.5), 0.08),
            matFrame
        );
        footCore.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
        leg.kneePivot.add(footCore);

        const footSole = makeMesh(
            `foot_sole_${side}${idx}`,
            makeRoundedBox(0.34 * S, 0.045 * S, 0.38 * S, 0.015 * S, 2, 2.5),
            matRubber
        );
        footSole.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.052 * S, leg.footEndLocal[2]);
        leg.kneePivot.add(footSole);

        for (const toeSgn of [-1, 1]) {
            const toeTag = toeSgn > 0 ? 'l' : 'r';
            const toeClaw = makeMesh(
                `foot_toe_${side}${idx}_${toeTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.16 * S, 0.02 * S, 2, 2.5), 0.10),
                matArmor
            );
            toeClaw.position.set(
                leg.footEndLocal[0] + toeSgn * 0.095 * S,
                leg.footEndLocal[1] - 0.015 * S,
                leg.footEndLocal[2] + 0.18 * S
            );
            leg.kneePivot.add(toeClaw);
        }

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.45 - 0.085 * S, leg.femurEndLocal[2] * 0.45],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // ---- 3. Signature Rotating Missile Ring Assembly ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', chassisPivot, [0, L.ringY, 0], {
        role: 'vfx_spinner',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y' }
    }));

    const collarGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rCollar, -0.06 * S], [L.rCollar + 0.03 * S, 0], [L.rCollar, 0.07 * S], [0, 0.07 * S]
    ], lodSeg(20, 14));
    const ringCollar = makeMesh('missile_ring_collar', collarGeo, matFrame);
    ringOuterPivot.add(ringCollar);
    collarGeo.dispose();

    const rMid = (L.rRingInner + L.rRingOuter) * 0.5;
    const halfRingH = L.ringH * 0.5;
    const bevelR = 0.028 * S;
    const ringGeo = makeLatheProfile([
        [L.rRingInner + bevelR, -halfRingH],
        [L.rRingOuter - bevelR, -halfRingH],
        [L.rRingOuter, -halfRingH + bevelR],
        [L.rRingOuter, halfRingH - bevelR],
        [L.rRingOuter - bevelR, halfRingH],
        [L.rRingInner + bevelR, halfRingH],
        [L.rRingInner, halfRingH - bevelR],
        [L.rRingInner, -halfRingH + bevelR],
        [L.rRingInner + bevelR, -halfRingH]
    ], lodSeg(32, 20));
    const ringBody = markNamedPart(makeMesh('missile_ring_frame', bakeConvexEdgeHighlight(ringGeo, 0.12), matArmor));
    ringOuterPivot.add(ringBody);

    const glowTrackGeo = makeLatheProfile([
        [L.rRingInner - 0.008 * S, -0.024 * S],
        [L.rRingInner + 0.014 * S, -0.024 * S],
        [L.rRingInner + 0.014 * S, 0.024 * S],
        [L.rRingInner - 0.008 * S, 0.024 * S],
        [L.rRingInner - 0.008 * S, -0.024 * S]
    ], lodSeg(28, 18));
    const glowTrack = makeMesh('missile_ring_conduit', glowTrackGeo, matGlow, false);
    ringOuterPivot.add(glowTrack);

    // 4 heavy radial spokes linking collar to ring
    for (let s = 0; s < 4; s++) {
        const ang = (s * Math.PI) * 0.5 + Math.PI * 0.25;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        makeStrutBetween(
            `ring_spoke_${s + 1}`,
            [dx * (L.rCollar - 0.04 * S), 0, dz * (L.rCollar - 0.04 * S)],
            [dx * (L.rRingInner + 0.05 * S), 0, dz * (L.rRingInner + 0.05 * S)],
            [0.068 * S, 0.056 * S],
            matFrame,
            { parent: ringOuterPivot }
        );
    }

    // Radial Missile Launcher Pods around ring_outer_pivot
    const warheadBaseGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.045 * S], [0.022 * S, 0.085 * S], [0, 0.105 * S]
    ], lodSeg(10, 6));
    warheadBaseGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.podCount; i++) {
        const ang = (i / L.podCount) * Math.PI * 2;
        const podMount = makeGroup(`missile_pod_mount_${i + 1}`);
        podMount.position.set(Math.sin(ang) * rMid, halfRingH + 0.045 * S, Math.cos(ang) * rMid);
        podMount.rotation.y = ang;
        ringOuterPivot.add(podMount);

        const pylon = makeMesh(
            `missile_pod_pylon_${i + 1}`,
            makeRoundedBox(0.14 * S, 0.10 * S, 0.18 * S, 0.018 * S, 2, 2.5),
            matFrame
        );
        pylon.position.set(0, -0.045 * S, 0);
        podMount.add(pylon);

        const podTilt = makeGroup(`missile_pod_cant_${i + 1}`);
        podTilt.position.set(0, 0.04 * S, 0.02 * S);
        podTilt.rotation.x = -0.30;
        podMount.add(podTilt);

        const podBox = makeMesh(
            `missile_pod_box_${i + 1}`,
            bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.22 * S, 0.32 * S, 0.03 * S, 0.08 * S, 0.012 * S), 0.10),
            matTrim
        );
        podTilt.add(podBox);

        const podCap = makeMesh(
            `missile_pod_cap_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.045 * S, 0.28 * S, 0.012 * S, 2, 2.5), 0.10),
            matArmor
        );
        podCap.position.set(0, 0.115 * S, -0.01 * S);
        podTilt.add(podCap);

        const cellOffsets = [
            [-0.06 * S, 0.045 * S],
            [0.06 * S, 0.045 * S],
            [-0.06 * S, -0.045 * S],
            [0.06 * S, -0.045 * S]
        ];
        for (const [cIdx, [ox, oy]] of cellOffsets.entries()) {
            const wh = makeMesh(`missile_warhead_${i + 1}_${cIdx + 1}`, warheadBaseGeo.clone(), matWarhead);
            wh.position.set(ox, oy, 0.095 * S);
            podTilt.add(wh);
        }

        if (L.hasArmorShields) {
            const shield = makeMesh(
                `ring_bumper_shield_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, 0.065 * S, 0.016 * S, 2, 2.55), 0.12),
                matArmor
            );
            shield.position.set(0, -0.06 * S, 0.14 * S);
            podMount.add(shield);
        }
    }
    warheadBaseGeo.dispose();

    // ---- 4. Elevated Boss Command Turret + Twin Siege Cannons ----
    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [0.40 * S, 0], [0.38 * S, 0.24 * S], [0.33 * S, 0.30 * S], [0, 0.30 * S]
    ], lodSeg(18, 12));
    const slewPedestal = makeMesh('boss_turret_pedestal', slewPedestalGeo, matFrame);
    slewPedestal.position.set(0, L.hullH * 0.5 + 0.04 * S, 0);
    chassisPivot.add(slewPedestal);
    slewPedestalGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const turretHull = markNamedPart(makeMesh(
        'boss_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.055 * S, 2, 2.55), 0.12),
        matArmor
    ));
    turretHull.position.set(0, 0.14 * S, -0.04 * S);
    turretYaw.add(turretHull);

    const turretCrown = makeMesh(
        'boss_turret_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.72, 0.12 * S, L.turretD * 0.72, 0.03 * S, 2, 2.55), 0.12),
        matTrim
    );
    turretCrown.position.set(0, 0.36 * S, -0.08 * S);
    turretYaw.add(turretCrown);

    // Boss glowing visor sensor across front of turret
    const bossVisorHousing = makeMesh(
        'boss_visor_housing',
        makeRecessedPanel(0.54 * S, 0.13 * S, 0.12 * S, 0.022 * S, 0.05 * S, 0.01 * S),
        matFrame
    );
    bossVisorHousing.position.set(0, 0.22 * S, L.turretD * 0.5 - 0.03 * S);
    turretYaw.add(bossVisorHousing);

    const bossVisorGlow = makeMesh(
        'boss_visor_optic',
        makeRoundedBox(0.46 * S, 0.075 * S, 0.06 * S, 0.015 * S, 2, 2.5),
        matGlow,
        false
    );
    bossVisorGlow.position.set(0, 0.22 * S, L.turretD * 0.5 - 0.01 * S);
    turretYaw.add(bossVisorGlow);

    // Rear turret ammo bustle & exhaust louvers
    const turretBustle = makeMesh(
        'boss_turret_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.26 * S, 0.30 * S, 0.035 * S, 2, 2.55), 0.10),
        matFrame
    );
    turretBustle.position.set(0, 0.15 * S, -L.turretD * 0.5 - 0.12 * S);
    turretYaw.add(turretBustle);

    // Hero Asymmetry on Turret (moves with turretYaw -> zero sweep clip):
    // Left (+X): Tall targeting radar mast + emitter dish
    const radarBase = makeMesh(
        'turret_radar_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.025 * S, 2, 2.5), 0.10),
        matFrame
    );
    radarBase.position.set(L.turretW * 0.5 + 0.04 * S, 0.22 * S, -0.18 * S);
    turretYaw.add(radarBase);

    const radarMast = makeMesh(
        'turret_radar_mast',
        makeRoundedBox(0.04 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5),
        matChrome
    );
    radarMast.position.set(L.turretW * 0.5 + 0.04 * S, 0.46 * S, -0.18 * S);
    turretYaw.add(radarMast);

    const radarBar = makeMesh(
        'turret_radar_scanner',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.075 * S, 0.08 * S, 0.016 * S, 2, 2.5), 0.10),
        matTrim
    );
    radarBar.position.set(L.turretW * 0.5 + 0.04 * S, 0.68 * S, -0.18 * S);
    turretYaw.add(radarBar);

    // Right (-X): Heavy rotary ammo drum + cheek armor shield
    const ammoDrumGeo = makeLatheProfile([
        [0, -0.14 * S], [0.16 * S, -0.14 * S], [0.175 * S, -0.10 * S], [0.175 * S, 0.10 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(16, 10));
    ammoDrumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = makeMesh('turret_ammo_drum_r', ammoDrumGeo, matTrim);
    ammoDrum.position.set(-L.turretW * 0.5 - 0.10 * S, 0.14 * S, -0.06 * S);
    turretYaw.add(ammoDrum);
    ammoDrumGeo.dispose();

    // Twin Heavy Siege Cannons (clear above missile ring pods even at max depression)
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.10 * S, L.turretD * 0.5 - 0.04 * S], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 6] }
    }));
    const mantlet = makeMesh(
        'cannon_mantlet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.20 * S, 0.22 * S, 0.032 * S, 2, 2.55), 0.10),
        matFrame
    );
    barrelPitch.add(mantlet);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.24 * S, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const barrelProfile = [
        [0, 0],
        [0.072 * S, 0],
        [0.072 * S, L.barrelLen * 0.35],
        [0.056 * S, L.barrelLen * 0.38],
        [0.050 * S, L.barrelLen * 0.90],
        [0.074 * S, L.barrelLen * 0.92],
        [0.074 * S, L.barrelLen],
        [0.042 * S, L.barrelLen],
        [0, L.barrelLen - 0.04 * S]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bGeo = makeLatheProfile(barrelProfile, lodSeg(14, 10));
        bGeo.rotateX(Math.PI * 0.5);
        const barrel = makeMesh(`siege_cannon_barrel_${tag}`, bGeo, matFrame);
        barrel.position.set(sgn * L.barrelSpreadX, 0, 0.04 * S);
        recoilOffset.add(barrel);
        bGeo.dispose();

        const shroud = makeMesh(
            `cannon_cooling_shroud_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.12 * S, L.barrelLen * 0.42, 0.02 * S, 2, 2.5), 0.10),
            matArmor
        );
        shroud.position.set(sgn * L.barrelSpreadX, 0.015 * S, L.barrelLen * 0.24);
        recoilOffset.add(shroud);

        const recoilRod = makeMesh(
            `cannon_recoil_rod_${tag}`,
            makeRoundedBox(0.032 * S, 0.032 * S, L.barrelLen * 0.46, 0.008 * S, 1, 2.5),
            matChrome
        );
        recoilRod.position.set(sgn * L.barrelSpreadX, -0.068 * S, L.barrelLen * 0.24);
        recoilOffset.add(recoilRod);
    }

    // ---- 5. 512px Unit & Hazard Decals ----
    mountSurfaceDecal('decal_turret_top_id', turretCrown, matDecalUnit, [0.46 * S, 0.46 * S], {
        face: '+y',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: turretYaw
    });
    mountSurfaceDecal('decal_hull_front_warn', upperDeck, matDecalWarning, [0.22 * S, 0.22 * S], {
        face: '+y',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, -0.34 * S],
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.06 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('shoulder_mount_r', turretYaw, [-L.turretW * 0.5 - 0.10 * S, 0.34 * S, -0.06 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('vfx_origin', corePivot, [0, 0, 0.08 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(hullMesh, { name: 'col_mech_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(ringBody, { name: 'col_missile_ring', type: 'box', parentNode: ringOuterPivot, layer: 'mechanism' });
    addAutoCollider(turretHull, { name: 'col_boss_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}