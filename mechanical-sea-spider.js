// Asset: mechanical_sea_spider | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (6/8-leg abyssal walker)
// Features: Articulated hydraulic legs, bathysphere ocular hull, 360° harpoon turret, ballast tanks

export const meta = {
    id: 'mechanical_sea_spider',
    name: 'Mechanical Sea Spider',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'aquatic_crawler'],
    sceneTags: ['mech', 'spider', 'sea_spider', 'aquatic', 'deep_sea', 'walker', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_brass', options: ['abyssal_brass', 'deep_cobalt', 'hadal_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        legCount: { type: 'select', group: 'structure', default: '6', options: ['6', '8'] },
        hasSonarPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Hexa-Crawler',
            values: { colorway: 'abyssal_brass', accentColor: '', legSpread: 1.0, legCount: '6', hasSonarPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Reef Scout Drone',
            values: { colorway: 'deep_cobalt', accentColor: '', legSpread: 0.85, legCount: '6', hasSonarPods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Hadal Octo-Leviathan',
            values: { colorway: 'hadal_obsidian', accentColor: '', legSpread: 1.2, legCount: '8', hasSonarPods: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Trench',
            values: { colorway: 'deep_cobalt', accentColor: '#00E5FF', legSpread: 1.05, legCount: '6', hasSonarPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Salvage Octopod',
            values: { colorway: 'abyssal_brass', accentColor: '#FF9E2C', legSpread: 1.15, legCount: '8', hasSonarPods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['abyssal_diving_bell', 'deep_sea_hydro_drone', 'coral_thermal_vent', 'submersible_dock_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_brass', 'deep_cobalt', 'hadal_obsidian'], 'abyssal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const legCount = pick(String(options.legCount ?? '6'), ['6', '8'], '6');
    const legCountNum = legCount === '8' ? 8 : 6;
    const hasSonarPods = options.hasSonarPods !== undefined ? Boolean(options.hasSonarPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, legCount, hasSonarPods, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        abyssal_brass: {
            armor: '#2C5D63',
            brass: '#C8963E',
            frame: '#272E36',
            chrome: '#B8C8D4',
            rubber: '#23272C',
            glass: '#7FD8F5',
            glow: '#00E5FF'
        },
        deep_cobalt: {
            armor: '#2A4B7C',
            brass: '#D4A24C',
            frame: '#242B35',
            chrome: '#C2D0DC',
            rubber: '#22262B',
            glass: '#8FD3F4',
            glow: '#38F2FF'
        },
        hadal_obsidian: {
            armor: '#363D48',
            brass: '#C95B3B',
            frame: '#1E232A',
            chrome: '#B4C2CE',
            rubber: '#1C2026',
            glass: '#7AD4EA',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.08 * S,
        hullW: 1.06 * S,
        hullH: 0.44 * S,
        hullD: 1.26 * S,
        abdomenW: 0.72 * S,
        abdomenH: 0.36 * S,
        abdomenD: 0.68 * S,
        rCoxa: 0.54 * S,
        rKnee: 1.14 * S * legSpread,
        rFoot: 1.56 * S * legSpread,
        rViewport: 0.17 * S,
        rTank: 0.13 * S,
        tankLen: 0.54 * S,
        turretY: 0.43 * S,
        turretZ: -0.02 * S,
        barrelLen: 1.18 * S,
        footPadH: 0.11 * S
    });

    const matArmor = makeMat('mat_sea_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.25, metalness: 0.26, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_sea_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matFrame = makeMat('mat_sea_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matChrome = makeMat('mat_sea_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_sea_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sea_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_sea_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalGauge = makeCanvasDecal('mat_sea_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#18222B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.strokeStyle = i >= 9 ? '#FF5252' : '#CFE6F2';
            ctx.lineWidth = i % 3 === 0 ? w * 0.024 : w * 0.012;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#CFE6F2';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.46, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.15 });

    const matDecalStencil = makeCanvasDecal('mat_sea_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2E7CF';
        ctx.fillRect(w * 0.06, h * 0.16, w * 0.88, h * 0.09);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.06, h * 0.78, w * 0.58, h * 0.08);
        ctx.fillStyle = '#F2E7CF';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.fillText('PYCNO-06', w * 0.08, h * 0.62, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sea_armor) matByName.mat_sea_armor.color.set(p.armor);
        if (matByName.mat_sea_brass) matByName.mat_sea_brass.color.set(p.brass);
        if (matByName.mat_sea_frame) matByName.mat_sea_frame.color.set(p.frame);
        if (matByName.mat_sea_chrome) matByName.mat_sea_chrome.color.set(p.chrome);
        if (matByName.mat_sea_glass) matByName.mat_sea_glass.color.set(p.glass);
        if (matByName.mat_sea_glow) {
            matByName.mat_sea_glow.color.set(g);
            setDayEmissive(matByName.mat_sea_glow, g, 0.38);
            setNightEmissive(matByName.mat_sea_glow, g, 1.55);
        }
    });

    // ---- 1. Central Cephalothorax Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-12, 12] }
    }));

    const hullCore = markNamedPart(makeMesh(
        'cephalothorax_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.085 * S, 2, 2.45)),
        matArmor
    ));
    chassisPivot.add(hullCore);

    const upperCarapace = makeMesh(
        'dorsal_carapace_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.86, 0.11 * S, L.hullD * 0.84, 0.035 * S, 2, 2.5)),
        matArmor
    );
    upperCarapace.position.set(0, L.hullH * 0.5 + 0.015 * S, -0.02 * S);
    chassisPivot.add(upperCarapace);

    const keelFrame = makeMesh(
        'ventral_keel_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.72, 0.16 * S, L.hullD * 0.88, 0.04 * S, 2, 2.5, 0.82)),
        matFrame
    );
    keelFrame.position.set(0, -L.hullH * 0.5 - 0.025 * S, -0.02 * S);
    chassisPivot.add(keelFrame);

    for (const zBand of [-0.34 * S, 0.24 * S]) {
        const ribBand = makeMesh(
            zBand > 0 ? 'hull_brass_collar_fwd' : 'hull_brass_collar_aft',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hullW + 0.03 * S, L.hullH * 0.74, 0.075 * S, 0.02 * S, 2, 2.5)),
            matBrass
        );
        ribBand.position.set(0, 0.01 * S, zBand);
        chassisPivot.add(ribBand);
    }

    mountSurfaceDecal('hull_stencil_l', hullCore, matDecalStencil, [0.38 * S, 0.18 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0.06 * S, 0.04 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('hull_stencil_r', hullCore, matDecalStencil, [0.38 * S, 0.18 * S], {
        face: '-x', surfaceOffset: 0.005 * S, offsetUV: [-0.06 * S, 0.04 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // ---- 2. Front Bathysphere Ocular Cluster & Mandible Chelicerae (+Z) ----
    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rViewport * 1.16, 0], [L.rViewport * 1.18, 0.055 * S],
        [L.rViewport * 0.96, 0.095 * S], [L.rViewport * 0.76, 0.095 * S], [0, 0.06 * S]
    ], 18);
    bezelGeo.rotateX(Math.PI * 0.5);
    const frontBezel = markNamedPart(makeMesh('bathysphere_ocular_bezel', bezelGeo, matBrass));
    frontBezel.position.set(0, 0.03 * S, L.hullD * 0.5 - 0.035 * S);
    chassisPivot.add(frontBezel);
    bezelGeo.dispose();

    const irisGeo = makeLatheProfile([
        [0, 0], [L.rViewport * 0.72, 0], [L.rViewport * 0.70, 0.035 * S], [0, 0.055 * S]
    ], 16);
    irisGeo.rotateX(Math.PI * 0.5);
    const frontIris = makeMesh('bathysphere_ocular_core', irisGeo, matGlow, false);
    frontIris.position.set(0, 0.03 * S, L.hullD * 0.5 + 0.025 * S);
    chassisPivot.add(frontIris);
    irisGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [L.rViewport * 0.84, 0], [L.rViewport * 0.80, 0.045 * S],
        [L.rViewport * 0.54, 0.095 * S], [0, 0.115 * S]
    ], 16);
    domeGeo.rotateX(Math.PI * 0.5);
    const frontGlass = makeMesh('bathysphere_ocular_glass', domeGeo, matGlass, false);
    frontGlass.position.set(0, 0.03 * S, L.hullD * 0.5 + 0.038 * S);
    chassisPivot.add(frontGlass);
    domeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const subEyeRingGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.064 * S, 0.055 * S], [0, 0.055 * S]
        ], 12);
        subEyeRingGeo.rotateX(Math.PI * 0.5);
        const subRing = makeMesh(`aux_eye_bezel_${tag}`, subEyeRingGeo, matBrass);
        subRing.position.set(sgn * 0.27 * S, 0.075 * S, L.hullD * 0.5 - 0.03 * S);
        subRing.rotation.y = sgn * 0.24;
        chassisPivot.add(subRing);
        subEyeRingGeo.dispose();

        const subLens = makeMesh(`aux_eye_glow_${tag}`, makeRoundedBox(0.075 * S, 0.04 * S, 0.032 * S, 2, 2.2), matGlow, false);
        subLens.position.set(sgn * 0.28 * S, 0.075 * S, L.hullD * 0.5 + 0.015 * S);
        subLens.rotation.y = sgn * 0.24;
        chassisPivot.add(subLens);

        // Articulated mechanical chelicerae / pincers beneath viewport
        const pRoot = [sgn * 0.23 * S, -0.13 * S, L.hullD * 0.5 - 0.06 * S];
        const pMid = [sgn * 0.30 * S, -0.19 * S, L.hullD * 0.5 + 0.22 * S];
        const pTip = [sgn * 0.14 * S, -0.22 * S, L.hullD * 0.5 + 0.38 * S];
        makeStrutBetween(`mandible_arm_${tag}`, pRoot, pMid, [0.048 * S, 0.036 * S], matFrame, { parent: chassisPivot });
        makeStrutBetween(`mandible_claw_${tag}`, pMid, pTip, [0.036 * S, 0.016 * S], matChrome, { parent: chassisPivot });
        const pincerJoint = makeMesh(`mandible_knuckle_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S,0.025 * S, 2, 2.4), matBrass);
        pincerJoint.position.set(pMid[0], pMid[1], pMid[2]);
        chassisPivot.add(pincerJoint);
    }

    // ---- 3. Rear Hydro-Jet Abdomen, Ballast Tanks & Asymmetric Winch (-Z) ----
    const abdomen = markNamedPart(makeMesh(
        'opisthosoma_abdomen',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abdomenW, L.abdomenH, L.abdomenD, 0.08 * S, 2, 2.45)),
        matArmor
    ));
    abdomen.position.set(0, 0.01 * S, -L.hullD * 0.5 - L.abdomenD * 0.36);
    chassisPivot.add(abdomen);

    const rearVent = makeMesh(
        'abdomen_exhaust_vent',
        makeRecessedPanel(0.42 * S, 0.18 * S, 0.09 * S, 0.026 * S, 0.045 * S, 0.008 * S, { face: '-z' }),
        matFrame
    );
    rearVent.position.set(0, 0.02 * S, -L.hullD * 0.5 - L.abdomenD * 0.85);
    chassisPivot.add(rearVent);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.095 * S, 0.14 * S], [0.125 * S, 0.22 * S], [0.085 * S, 0.22 * S], [0, 0.15 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jet = makeMesh(`hydro_jet_nozzle_${tag}`, nozzleGeo, matFrame);
        jet.position.set(sgn * 0.24 * S, -0.06 * S, -L.hullD * 0.5 - L.abdomenD * 0.72);
        chassisPivot.add(jet);

        const jetGlow = makeMesh(`hydro_jet_core_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.04 * S, 0.045 * S, 2, 2.2), matGlow, false);
        jetGlow.position.set(sgn * 0.24 * S, -0.06 * S, -L.hullD * 0.5 - L.abdomenD * 0.72 - 0.18 * S);
        chassisPivot.add(jetGlow);

        // Side compressed-air ballast tanks along rear flanks
        const tankGeo = makeLatheProfile([
            [0, -L.tankLen * 0.5], [L.rTank * 0.78, -L.tankLen * 0.46], [L.rTank, -L.tankLen * 0.36],
            [L.rTank, L.tankLen * 0.36], [L.rTank * 0.78, L.tankLen * 0.46], [0, L.tankLen * 0.5]
        ], 14);
        tankGeo.rotateX(Math.PI * 0.5);
        const tank = makeMesh(`ballast_tank_${tag}`, tankGeo, matBrass);
        tank.position.set(sgn * 0.44 * S, 0.10 * S, -L.hullD * 0.5 - 0.18 * S);
        chassisPivot.add(tank);
        tankGeo.dispose();

        for (const zOff of [-0.14 * S, 0.14 * S]) {
            const strap = makeMesh(`ballast_strap_${tag}_${zOff > 0 ? 'f' : 'a'}`, makeRoundedBox(L.rTank * 2.15, L.rTank * 2.15, 0.045 * S, 0.015 * S, 2, 2.4), matFrame);
            strap.position.set(sgn * 0.44 * S, 0.10 * S, -L.hullD * 0.5 - 0.18 * S + zOff);
            chassisPivot.add(strap);
        }

        if (hasSonarPods) {
            const fin = makeMesh(`hydro_stabilizer_fin_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.24 * S, 0.36 * S, 0.012 * S, 2, 2.5)), matArmor);
            fin.position.set(sgn * 0.52 * S, 0.16 * S, -L.hullD * 0.5 - 0.26 * S);
            fin.rotation.z = -sgn * 0.35;
            chassisPivot.add(fin);
        }
    }
    nozzleGeo.dispose();

    // Hero Asymmetry: Right-flank salvage pressure-valve & gauge pod (below turret sweep plane)
    const valveBody = makeMesh('salvage_valve_housing', makeRoundedBox(0.18 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5), matFrame);
    valveBody.position.set(-L.hullW * 0.5 - 0.05 * S, 0.06 * S, -0.34 * S);
    chassisPivot.add(valveBody);

    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.035 * S], [0, 0.035 * S]], 16);
    const gaugeCap = makeMesh('pressure_gauge_bezel', gaugeCapGeo, matBrass);
    gaugeCap.position.set(-L.hullW * 0.5 - 0.05 * S, 0.15 * S, -0.34 * S);
    chassisPivot.add(gaugeCap);
    gaugeCapGeo.dispose();

    mountSurfaceDecal('pressure_gauge_face', gaugeCap, matDecalGauge, [0.145 * S, 0.145 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // ---- 4. Articulated Mechanical Sea-Spider Legs (6 or 8 via buildMechanicalLeg) ----
    let sampleLegLen = 1.15 * S;
    const legSpecs = legCountNum === 8
        ? [['l', 1, 32], ['l', 2, 68], ['l', 3, 110], ['l', 4, 146], ['r', 1, -32], ['r', 2, -68], ['r', 3, -110], ['r', 4, -146]]
        : [['l', 1, 38], ['l', 2, 90], ['l', 3, 140], ['r', 1, -38], ['r', 2, -90], ['r', 3, -140]];

    for (const [side, idx, degA] of legSpecs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad), cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.04 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, 0.40 * S, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footPadH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaCap = makeMesh(`coxa_housing_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.19 * S, 0.21 * S, 0.038 * S, 2, 2.5)), matFrame);
        const coxaTrim = makeMesh(`coxa_brass_ring_${side}${idx}`, makeRoundedBox(0.22 * S, 0.14 * S, 0.065 * S, 0.018 * S, 2, 2.5), matBrass);
        coxaTrim.position.set(0, 0, 0.06 * S);
        leg.coxaPivot.add(coxaCap, coxaTrim);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.072 * S, 0.062 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(
            `femur_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.145 * S, leg.femurLength * 0.72, 0.032 * S, 2, 2.5)),
            matArmor
        );
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.042 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeCap = makeMesh(`knee_armor_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.19 * S, 0.20 * S, 0.04 * S, 2, 2.5)), matArmor);
        kneeCap.position.set(0, 0.04 * S, 0.035 * S);
        const kneeBolt = makeMesh(`knee_brass_bolt_${side}${idx}`, makeRoundedBox(0.21 * S, 0.09 * S, 0.03 * S, 2, 2.4), matBrass);
        kneeBolt.position.set(0, 0.01 * S, 0);
        leg.kneePivot.add(kneeCap, kneeBolt);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.065 * S, 0.046 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaPlate = makeMesh(
            `tibia_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, leg.tibiaLength * 0.54, 0.145 * S, 0.028 * S, 2, 2.5)),
            matArmor
        );
        tibiaPlate.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.52, leg.footEndLocal[2] * 0.5 + 0.048 * S);
        tibiaPlate.rotation.x = -tibiaTilt;

        const ankleBellows = makeMesh(`ankle_bellows_${side}${idx}`, makeRoundedBox(0.13 * S, 0.12 * S, 0.13 * S, 0.035 * S, 2, 2.3), matRubber);
        ankleBellows.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.09 * S, leg.footEndLocal[2]);

        const footPad = makeMesh(`foot_pad_${side}${idx}`, makeRoundedBox(0.24 * S, L.footPadH, 0.30 * S, 0.03 * S, 2, 2.4), matRubber);
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);

        const footClaw = makeMesh(`foot_claw_${side}${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.15 * S, 0.022 * S, 2, 2.5)), matBrass);
        footClaw.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.012 * S, leg.footEndLocal[2] + 0.16 * S);
        leg.kneePivot.add(tibiaPlate, ankleBellows, footPad, footClaw);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.075 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.032 * S, 0.018 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // ---- 5. Top 360° Bathysphere Harpoon & Sonar Turret ----
    const slewRingGeo = makeLatheProfile([
        [0, 0], [0.35 * S, 0], [0.35 * S, 0.065 * S], [0.30 * S, 0.105 * S], [0, 0.105 * S]
    ], 18);
    const slewRing = makeMesh('turret_slew_ring', slewRingGeo, matBrass);
    slewRing.position.set(0, L.hullH * 0.5 + 0.045 * S, L.turretZ);
    chassisPivot.add(slewRing);
    slewRingGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretHull = markNamedPart(makeMesh(
        'turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.33 * S, 0.84 * S, 0.065 * S, 2, 2.45)),
        matArmor
    ));
    turretYaw.add(turretHull);

    const cupolaBaseGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.21 * S, 0.065 * S], [0.18 * S, 0.095 * S], [0, 0.095 * S]
    ], 16);
    const cupolaBase = makeMesh('turret_cupola_ring', cupolaBaseGeo, matBrass);
    cupolaBase.position.set(0, 0.155 * S, -0.04 * S);
    turretYaw.add(cupolaBase);
    cupolaBaseGeo.dispose();

    const cupolaGlassGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.155 * S, 0.055 * S], [0.10 * S, 0.105 * S], [0, 0.12 * S]
    ], 16);
    const cupolaGlass = makeMesh('turret_sonar_dome', cupolaGlassGeo, matGlass, false);
    cupolaGlass.position.set(0, 0.24 * S, -0.04 * S);
    turretYaw.add(cupolaGlass);
    cupolaGlassGeo.dispose();

    const turretOptic = makeMesh(
        'turret_optic_pod',
        makeRecessedPanel(0.17 * S, 0.13 * S, 0.20 * S, 0.024 * S, 0.048 * S, 0.01 * S),
        matGlow,
        false
    );
    turretOptic.position.set(-0.23 * S, 0.21 * S, 0.19 * S);

    // Asymmetric sonar periscope mast on turret left (+X) — rotates with turret
    const sonarMast = makeMesh('turret_sonar_mast', makeRoundedBox(0.036 * S, 0.44 * S, 0.036 * S, 0.01 * S, 1, 2.5), matChrome);
    sonarMast.position.set(0.26 * S, 0.34 * S, -0.22 * S);
    const sonarBeacon = makeMesh('turret_sonar_beacon', makeRoundedBox(0.075 * S, 0.075 * S, 0.028 * S, 2, 2.2), matGlow, false);
    sonarBeacon.position.set(0.26 * S, 0.56 * S, -0.22 * S);

    const turretRearVent = makeMesh(
        'turret_rear_heatsink',
        makeRecessedPanel(0.44 * S, 0.17 * S, 0.09 * S, 0.024 * S, 0.04 * S, 0.008 * S, { face: '-z' }),
        matFrame
    );
    turretRearVent.position.set(0, 0.01 * S, -0.43 * S);
    turretYaw.add(turretOptic, sonarMast, sonarBeacon, turretRearVent);

    // Articulated Harpoon / Sonic-Lance Cannon
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.03 * S, 0.36 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.20 * S, 0] }
    });

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.082 * S, 0.28 * S], [0.062 * S, 0.32 * S],
        [0.056 * S, L.barrelLen * 0.86], [0.078 * S, L.barrelLen * 0.92],
        [0.048 * S, L.barrelLen], [0, L.barrelLen + 0.12 * S]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = markNamedPart(makeMesh('harpoon_lance_barrel', barrelGeo, matFrame));
    recoilPivot.add(mainBarrel);
    barrelGeo.dispose();

    const barrelCollarGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.092 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    barrelCollarGeo.rotateX(Math.PI * 0.5);
    const barrelCollar = makeMesh('harpoon_brass_collar', barrelCollarGeo, matBrass);
    barrelCollar.position.set(0, 0, 0.34 * S);
    recoilPivot.add(barrelCollar);
    barrelCollarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`harpoon_guide_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.035 * S, L.barrelLen * 0.68, 0.006 * S, 1, 2.5), matChrome);
        rail.position.set(sgn * 0.072 * S, 0, L.barrelLen * 0.45);
        recoilPivot.add(rail);
    }

    if (hasSonarPods) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = markNamedPart(makeMesh(
                `sonar_torpedo_pod_${tag}`,
                makeRecessedPanel(0.23 * S, 0.23 * S, 0.44 * S, 0.03 * S, 0.08 * S, 0.012 * S),
                matArmor
            ));
            pod.position.set(sgn * 0.50 * S, 0.05 * S, -0.04 * S);
            const podMount = makeMesh(`sonar_pod_mount_${tag}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.18 * S, 0.02 * S, 2, 2.5), matBrass);
            podMount.position.set(sgn * 0.38 * S, 0.05 * S, -0.04 * S);
            turretYaw.add(pod, podMount);
        }
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_l', chassisPivot, [0.24 * S, -0.06 * S, -L.hullD * 0.5 - L.abdomenD * 0.72 - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', chassisPivot, [-0.24 * S, -0.06 * S, -L.hullD * 0.5 - L.abdomenD * 0.72 - 0.22 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_beacon', turretYaw, [0.26 * S, 0.62 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_mech_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_mech_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });
    addCollider({
        name: 'col_mech_stance',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, -L.hipY * 0.45, 0],
        halfExtents: [L.rFoot * 0.92, L.hipY * 0.52, L.rFoot * 0.92],
        layer: 'vehicle'
    });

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
            stridePhaseCount: legCountNum
        }
    });
}