// Asset: energy_pulse_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal reinforced plinth + tapered pedestal + 360-deg armored yaw turret + energy core + recoiling pulse barrel(s)
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + core_pivot)

export const meta = {
    id: 'energy_pulse_turret',
    name: 'Energy Pulse Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_mechanism', 'energy_weapon', 'recoil_barrel'],
    sceneTags: ['turret', 'tower_defense', 'energy', 'pulse', 'sci_fi', 'defense', 'cannon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cobalt', options: ['aegis_cobalt', 'sentinel_sand', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelMode: { type: 'select', group: 'structure', default: 'twin_pulse', options: ['single_heavy', 'twin_pulse', 'tri_triad'] },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        hasRadarPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Twin Pulse', values: { colorway: 'aegis_cobalt', accentColor: '', barrelMode: 'twin_pulse', hasBlastShield: true, hasRadarPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Cannon', values: { colorway: 'sentinel_sand', accentColor: '', barrelMode: 'single_heavy', hasBlastShield: false, hasRadarPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Triad Battery', values: { colorway: 'obsidian_crimson', accentColor: '', barrelMode: 'tri_triad', hasBlastShield: true, hasRadarPod: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Overcharge', values: { colorway: 'aegis_cobalt', accentColor: '#00E5FF', barrelMode: 'twin_pulse', hasBlastShield: true, hasRadarPod: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Triad Recon', values: { colorway: 'sentinel_sand', accentColor: '#FF9E2C', barrelMode: 'tri_triad', hasBlastShield: false, hasRadarPod: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_relay_pylon', 'cryo_stasis_tower', 'automated_sentry_bunker', 'shield_generator_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cobalt', 'sentinel_sand', 'obsidian_crimson'], 'aegis_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelMode = pick(options.barrelMode, ['single_heavy', 'twin_pulse', 'tri_triad'], 'twin_pulse');
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const hasRadarPod = options.hasRadarPod !== undefined ? Boolean(options.hasRadarPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelMode, hasBlastShield, hasRadarPod, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aegis_cobalt: { primary: '#3A5E8C', trim: '#2E3642', plinth: '#525964', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', glass: '#8FD3F4' },
        sentinel_sand: { primary: '#C8A772', trim: '#3D3A34', plinth: '#5C5852', metal: '#A8B2BC', brass: '#D4A24C', glow: '#FF9E2C', glass: '#A7DFEE' },
        obsidian_crimson: { primary: '#3E434E', trim: '#22262E', plinth: '#454A54', metal: '#9EA8B4', brass: '#C93B4B', glow: '#FF3B6B', glass: '#9AC8E8' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.16 * S,
        plinthH: 0.22 * S,
        rCollar: 0.94 * S,
        collarH: 0.14 * S,
        pedestalW: 1.18 * S,
        pedestalD: 1.18 * S,
        pedestalH: 0.94 * S,
        pedestalBotY: 0.34 * S,
        pedestalTopY: 1.28 * S,
        slewH: 0.16 * S,
        rSlew: 0.56 * S,
        yawPivotY: 1.44 * S,
        turretW: 1.14 * S,
        turretH: 0.58 * S,
        turretD: 1.36 * S,
        pitchLocalY: 0.34 * S,
        pitchLocalZ: 0.44 * S,
        recoilLocalZ: 0.34 * S,
        recoilStroke: 0.18 * S,
        barrelLen: (barrelMode === 'single_heavy' ? 1.18 : 1.06) * S,
        muzzleLocalZ: (barrelMode === 'single_heavy' ? 1.24 : 1.12) * S,
        rCore: 0.19 * S,
        rBarrel: (barrelMode === 'single_heavy' ? 0.115 : barrelMode === 'twin_pulse' ? 0.082 : 0.068) * S,
        rTriad: 0.165 * S,
        rBolt: 0.042 * S,
        rBeacon: 0.056 * S,
        rLens: 0.095 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlinth = makeMat('mat_turret_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.24, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_turret_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 1.6, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.primary);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_plinth) matByName.mat_turret_plinth.color.set(p.plinth);
        if (matByName.mat_turret_metal) matByName.mat_turret_metal.color.set(p.metal);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_glass) matByName.mat_turret_glass.color.set(p.glass);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.45);
            setNightEmissive(matByName.mat_turret_glow, g, 1.75);
        }
    });

    // ---- 1. Static Reinforced Octagonal Plinth & Tapered Pedestal ----
    const octPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI * 0.25);
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.025 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('turret_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rCollar), L.collarH, 0.020 * S, { axis: 'y', bevelSegments: 2 }));
    const collarMesh = markNamedPart(makeMesh('turret_plinth_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.48 * S, 0.42 * S, 0.032 * S, 2, L.smooth, 0.72));
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.028 * S], [L.rBolt * 0.72, 0.042 * S], [0, 0.042 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const bx = Math.cos(ang) * 0.74 * S;
        const bz = Math.sin(ang) * 0.74 * S;
        const leg = makeMesh(`turret_buttress_${i + 1}`, buttressGeo, matPrimary);
        leg.position.set(bx, L.plinthH + 0.22 * S, bz);
        leg.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(leg);

        const padBolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        padBolt.position.set(Math.cos(ang) * 0.96 * S, L.plinthH - 0.005 * S, Math.sin(ang) * 0.96 * S);
        animGroup.add(padBolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.075 * S, 2, L.smooth, 0.84));
    const shaftMesh = markNamedPart(makeMesh('turret_pedestal_shaft', shaftGeo, matPrimary));
    shaftMesh.position.set(0, L.pedestalBotY + L.pedestalH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Front recessed maintenance hatch (strictly proud of tapered shaft via mountOnBounds)
    const hatchGeo = makeRecessedPanel(0.56 * S, 0.46 * S, 0.11 * S, 0.065 * S, 0.045 * S, 0.014 * S, { face: '+z' });
    const hatchMesh = markNamedPart(makeMesh('turret_access_hatch', hatchGeo, matTrim));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.018 * S, [0, -0.04 * S, 0], animGroup);
    hatchGeo.dispose();

    const matStencil = makeCanvasDecal('mat_turret_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1B2028', primaryColor: pal.primary, accentColor: glowHex });
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PT-09', w * 0.5, h * 0.44, w * 0.78);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PULSE CORE', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 512, height: 512, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('turret_hatch_decal', hatchMesh, matStencil, [0.40 * S, 0.31 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup });

    // Back-3/4 static power junction box + twin armored power conduits (strictly below yawPivotY)
    const junctionGeo = makeRecessedPanel(0.54 * S, 0.42 * S, 0.16 * S, 0.055 * S, 0.04 * S, 0.014 * S, { face: '-z' });
    const junctionMesh = markNamedPart(makeMesh('turret_power_junction', junctionGeo, matTrim));
    mountOnBounds(junctionMesh, shaftMesh, '-z', 0.02 * S, [0, -0.06 * S, 0], animGroup);
    junctionGeo.dispose();

    for (const sx of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [sx * 0.22 * S, L.plinthH + 0.06 * S, -0.78 * S],
            [sx * 0.22 * S, L.plinthH + 0.30 * S, -0.76 * S],
            [sx * 0.18 * S, L.pedestalBotY + 0.48 * S, -0.58 * S]
        ], [0.046 * S, 0.042 * S, 0.042 * S], 12, 8);
        animGroup.add(makeMesh(`turret_power_conduit_${sx > 0 ? 'l' : 'r'}`, conduitGeo, matMetal));
        conduitGeo.dispose();
    }

    // Low-profile asymmetric static capacitor unit on plinth left-rear (top well below yawPivotY)
    const capBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.28 * S, 0.028 * S, 2, L.smooth));
    const capBox = markNamedPart(makeMesh('turret_static_capacitor', capBoxGeo, matTrim));
    capBox.position.set(0.68 * S, L.plinthH + 0.16 * S, -0.44 * S);
    animGroup.add(capBox);
    capBoxGeo.dispose();

    const capLedGeo = new THREE.SphereGeometry(0.036 * S, 8, 6);
    const capLed = makeMesh('turret_capacitor_led', capLedGeo, matGlow, false);
    capLed.position.set(0.68 * S, L.plinthH + 0.34 * S, -0.44 * S);
    animGroup.add(capLed);
    capLedGeo.dispose();

    // Slew-ring bearing deck
    const slewGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.04, 0],
        [L.rSlew * 1.04, 0.05 * S],
        [L.rSlew * 0.92, 0.07 * S],
        [L.rSlew * 0.92, 0.13 * S],
        [L.rSlew, 0.15 * S],
        [L.rSlew, L.slewH],
        [0, L.slewH]
    ], 20);
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matMetal));
    slewRing.position.set(0, L.pedestalTopY - 0.015 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // ---- 2. Articulated 360-deg Yaw Turret Assembly ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rSlew * 0.96, -0.02 * S],
        [L.rSlew * 0.96, 0.08 * S],
        [L.rSlew * 0.84, 0.11 * S],
        [0, 0.11 * S]
    ], 18);
    turretYaw.add(makeMesh('turret_rotary_deck', deckGeo, matTrim));
    deckGeo.dispose();

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.075 * S, 2, L.smooth, 0.88));
    const hullMesh = markNamedPart(makeMesh('turret_main_hull', hullGeo, matPrimary));
    hullMesh.position.set(0, 0.34 * S, -0.14 * S);
    turretYaw.add(hullMesh);
    hullGeo.dispose();

    // Side recessed intake/cooling bays (explicit upAxis '+x'/'-x' -> zero rotation needed)
    for (const sx of [-1, 1]) {
        const sideBayGeo = makeRecessedPanel(0.10 * S, 0.32 * S, 0.66 * S, 0.045 * S, 0.04 * S, 0.012 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const sideBay = makeMesh(`turret_side_bay_${sx > 0 ? 'l' : 'r'}`, sideBayGeo, matTrim);
        sideBay.position.set(sx * (L.turretW * 0.48 + 0.02 * S), 0.34 * S, -0.16 * S);
        turretYaw.add(sideBay);
        sideBayGeo.dispose();
    }

    // Rear counterweight bustle + heat sink fins + glowing charge bar (back-3/4 polish)
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.42 * S, 0.38 * S, 0.05 * S, 2, L.smooth));
    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bustleGeo, matTrim));
    bustleMesh.position.set(0, 0.36 * S, -0.84 * S);
    turretYaw.add(bustleMesh);
    bustleGeo.dispose();

    const finGeo = makeRoundedBox(0.68 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`turret_rear_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(0, 0.22 * S + f * 0.088 * S, -1.03 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const chargeBarGeo = makeRoundedBox(0.56 * S, 0.042 * S, 0.032 * S, 0.01 * S, 1, 2.4);
    const chargeBar = makeMesh('turret_rear_charge_bar', chargeBarGeo, matGlow, false);
    chargeBar.position.set(0, 0.52 * S, -1.02 * S);
    turretYaw.add(chargeBar);
    chargeBarGeo.dispose();

    // Top circular diagnostic dial hatch (top-down polish, clipCircle + shape: 'circle')
    const dialBaseGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.145 * S, 0.055 * S], [0, 0.055 * S]], 16);
    const dialBase = makeMesh('turret_top_dial_housing', dialBaseGeo, matTrim);
    dialBase.position.set(-0.28 * S, 0.62 * S, 0.06 * S);
    turretYaw.add(dialBase);
    dialBaseGeo.dispose();

    const matDial = makeCanvasDecal('mat_turret_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.12); ctx2d.lineTo(w * 0.5, h * 0.88); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.12, h * 0.5); ctx2d.lineTo(w * 0.88, h * 0.5); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('turret_top_dial_decal', dialBase, matDial, [0.24 * S, 0.24 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw });

    // Right-side asymmetric coolant manifold + warning beacon
    const manifoldGeo = makeTaperedTube([
        [-0.56 * S, 0.24 * S, -0.52 * S],
        [-0.64 * S, 0.34 * S, -0.32 * S],
        [-0.56 * S, 0.44 * S, -0.10 * S]
    ], [0.036 * S, 0.036 * S, 0.036 * S], 12, 8);
    turretYaw.add(makeMesh('turret_coolant_manifold', manifoldGeo, matBrass));
    manifoldGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBase = makeMesh('turret_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(-0.34 * S, 0.62 * S, -0.52 * S);
    turretYaw.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const beaconDome = makeMesh('turret_beacon_dome', beaconDomeGeo, matGlow, false);
    beaconDome.position.set(-0.34 * S, 0.69 * S, -0.52 * S);
    turretYaw.add(beaconDome);
    beaconDomeGeo.dispose();

    // ---- 3. Spinning Energy Pulse Core (core_pivot) ----
    const coreSocketGeo = makeLatheProfile([[0, 0], [0.28 * S, 0], [0.28 * S, 0.06 * S], [0.24 * S, 0.10 * S], [0, 0.10 * S]], 16);
    const coreSocket = markNamedPart(makeMesh('turret_core_cradle', coreSocketGeo, matTrim));
    coreSocket.position.set(0, 0.61 * S, -0.34 * S);
    turretYaw.add(coreSocket);
    coreSocketGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.84 * S, -0.34 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0));
    crystalGeo.scale(0.85, 1.32, 0.85);
    corePivot.add(markNamedPart(makeMesh('turret_pulse_crystal', crystalGeo, matGlow, false)));
    crystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.05, 0.022 * S, 8, 18);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('turret_core_ring_eq', coreRingGeo, matBrass));
    coreRingGeo.dispose();

    const coreGlassGeo = new THREE.SphereGeometry(L.rCore * 1.24, 14, 12);
    const coreGlass = markNamedPart(makeMesh('turret_core_dome', coreGlassGeo, matGlass, false));
    coreGlass.position.set(0, 0.84 * S, -0.34 * S);
    turretYaw.add(coreGlass);
    coreGlassGeo.dispose();

    for (const sx of [-1, 1]) {
        const archGeo = makeTaperedTube([
            [sx * 0.24 * S, 0.66 * S, -0.34 * S],
            [sx * 0.29 * S, 0.88 * S, -0.34 * S],
            [sx * 0.16 * S, 1.09 * S, -0.34 * S],
            [0, 1.12 * S, -0.34 * S]
        ], [0.028 * S, 0.026 * S, 0.024 * S, 0.022 * S], 12, 8);
        turretYaw.add(makeMesh(`turret_core_arch_${sx > 0 ? 'l' : 'r'}`, archGeo, matMetal));
        archGeo.dispose();
    }

    // Optional asymmetric target-acquisition radar/optics pod on left (+X) side of turret
    if (hasRadarPod) {
        makeStrutBetween('turret_radar_bracket', [0.46 * S, 0.44 * S, -0.22 * S], [0.76 * S, 0.64 * S, -0.18 * S], [0.036 * S, 0.030 * S], matTrim, { embed: 0.025 * S, parent: turretYaw });
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.34 * S, 0.036 * S, 2, L.smooth));
        const podMesh = markNamedPart(makeMesh('turret_radar_pod', podGeo, matPrimary));
        podMesh.position.set(0.76 * S, 0.66 * S, -0.16 * S);
        turretYaw.add(podMesh);
        podGeo.dispose();

        const lensRimGeo = makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens, 0.05 * S], [L.rLens * 0.78, 0.06 * S], [0, 0.06 * S]], 14);
        lensRimGeo.rotateX(Math.PI * 0.5);
        const lensRim = makeMesh('turret_radar_lens_rim', lensRimGeo, matMetal);
        lensRim.position.set(0.76 * S, 0.66 * S, 0.01 * S);
        turretYaw.add(lensRim);
        lensRimGeo.dispose();

        const lensEyeGeo = new THREE.SphereGeometry(L.rLens * 0.68, 10, 8);
        lensEyeGeo.scale(1, 1, 0.55);
        const lensEye = makeMesh('turret_radar_optic', lensEyeGeo, matGlow, false);
        lensEye.position.set(0.76 * S, 0.66 * S, 0.055 * S);
        turretYaw.add(lensEye);
        lensEyeGeo.dispose();

        const whipGeo = makeTaperedTube([
            [0.78 * S, 0.76 * S, -0.26 * S],
            [0.82 * S, 1.04 * S, -0.32 * S],
            [0.84 * S, 1.24 * S, -0.36 * S]
        ], [0.018 * S, 0.012 * S, 0.008 * S], 8, 6);
        turretYaw.add(makeMesh('turret_radar_antenna', whipGeo, matMetal));
        whipGeo.dispose();
    }

    // Twin front trunnion cheeks framing barrel_pitch_pivot
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.42 * S, 0.44 * S, 0.028 * S, 2, L.smooth));
    const pinGeo = makeLatheProfile([[0, -0.05 * S], [0.075 * S, -0.05 * S], [0.075 * S, 0.05 * S], [0, 0.05 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * 0.44 * S, L.pitchLocalY, L.pitchLocalZ - 0.08 * S);
        turretYaw.add(cheek);

        const pin = makeMesh(`turret_trunnion_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
        pin.position.set(sx * 0.50 * S, L.pitchLocalY, L.pitchLocalZ);
        turretYaw.add(pin);
    }
    cheekGeo.dispose();
    pinGeo.dispose();

    // ---- 4. Pitch Cradle & Prismatic Recoil Barrel Assembly ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.36 * S, 0.52 * S, 0.045 * S, 2, L.smooth));
    const breechMesh = markNamedPart(makeMesh('turret_gun_breech', breechGeo, matTrim));
    breechMesh.position.set(0, 0, 0.08 * S);
    barrelPitch.add(breechMesh);
    breechGeo.dispose();

    if (hasBlastShield) {
        const shieldPts = [
            [-0.48 * S, -0.24 * S], [0.48 * S, -0.24 * S],
            [0.54 * S, 0.08 * S], [0.34 * S, 0.32 * S],
            [-0.34 * S, 0.32 * S], [-0.54 * S, 0.08 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.065 * S, 0.016 * S, { axis: 'z', bevelSegments: 2 }));
        const shieldMesh = markNamedPart(makeMesh('turret_blast_shield', shieldGeo, matPrimary));
        shieldMesh.position.set(0, 0.04 * S, 0.30 * S);
        barrelPitch.add(shieldMesh);
        shieldGeo.dispose();

        const visorBarGeo = makeRoundedBox(0.42 * S, 0.055 * S, 0.05 * S, 0.012 * S, 1, 2.4);
        const visorBar = makeMesh('turret_shield_trim', visorBarGeo, matBrass);
        visorBar.position.set(0, 0.25 * S, 0.34 * S);
        barrelPitch.add(visorBar);
        visorBarGeo.dispose();
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = barrelMode === 'single_heavy'
        ? [[0, 0]]
        : barrelMode === 'twin_pulse'
            ? [[-0.19 * S, 0], [0.19 * S, 0]]
            : [0, 1, 2].map((b) => {
                const a = Math.PI * 0.5 + b * (Math.PI * 2 / 3);
                return [Math.cos(a) * L.rTriad, Math.sin(a) * L.rTriad];
            });

    const tubeGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.18, 0.22 * S],
        [L.rBarrel * 0.94, 0.26 * S],
        [L.rBarrel * 0.88, L.barrelLen * 0.84],
        [L.rBarrel * 1.24, L.barrelLen * 0.88],
        [L.rBarrel * 1.24, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);

    const coilGeo = new THREE.TorusGeometry(L.rBarrel * 1.12, 0.018 * S, 8, 16);
    const muzzleCoreGeo = new THREE.CylinderGeometry(L.rBarrel * 0.62, L.rBarrel * 0.62, 0.04 * S, 12);
    muzzleCoreGeo.rotateX(Math.PI * 0.5);

    barrelOffsets.forEach(([ox, oy], idx) => {
        const bMesh = markNamedPart(makeMesh(`turret_pulse_barrel_${idx + 1}`, tubeGeo, matMetal));
        bMesh.position.set(ox, oy, -0.04 * S);
        recoilPivot.add(bMesh);

        for (let c = 0; c < 3; c++) {
            const coil = makeMesh(`turret_accel_coil_${idx + 1}_${c + 1}`, coilGeo, matGlow, false);
            coil.position.set(ox, oy, (0.28 + c * 0.24) * S);
            recoilPivot.add(coil);
        }

        const tip = makeMesh(`turret_muzzle_emitter_${idx + 1}`, muzzleCoreGeo, matGlow, false);
        tip.position.set(ox, oy, L.barrelLen - 0.03 * S);
        recoilPivot.add(tip);
    });
    tubeGeo.dispose();
    coilGeo.dispose();
    muzzleCoreGeo.dispose();

    // Barrel clamp / stabilizer rails aligned to active barrel configuration
    if (barrelMode === 'single_heavy') {
        for (const sy of [-1, 1]) {
            const railGeo = makeRoundedBox(0.08 * S, 0.055 * S, L.barrelLen * 0.72, 0.014 * S, 1, 2.4);
            const rail = makeMesh(`turret_rail_guide_${sy > 0 ? 'top' : 'bot'}`, railGeo, matTrim);
            rail.position.set(0, sy * (L.rBarrel * 1.26), L.barrelLen * 0.44);
            recoilPivot.add(rail);
            railGeo.dispose();
        }
    } else if (barrelMode === 'twin_pulse') {
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.16 * S, 0.12 * S, 0.022 * S, 2, L.smooth));
        for (const zFrac of [0.36, 0.72]) {
            const yoke = makeMesh(`turret_twin_yoke_${zFrac > 0.5 ? 'fwd' : 'mid'}`, yokeGeo, matTrim);
            yoke.position.set(0, 0, L.barrelLen * zFrac);
            recoilPivot.add(yoke);
        }
        yokeGeo.dispose();
    } else {
        const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.11 * S, -0.055 * S], [0.11 * S, 0.055 * S], [0, 0.055 * S]], 12);
        hubGeo.rotateX(Math.PI * 0.5);
        for (const zFrac of [0.36, 0.72]) {
            const zPos = L.barrelLen * zFrac;
            const hub = makeMesh(`turret_triad_hub_${zFrac > 0.5 ? 'fwd' : 'mid'}`, hubGeo, matTrim);
            hub.position.set(0, 0, zPos);
            recoilPivot.add(hub);
            barrelOffsets.forEach(([ox, oy], bIdx) => {
                makeStrutBetween(`turret_triad_clamp_${zFrac > 0.5 ? 'f' : 'm'}_${bIdx + 1}`, [0, 0, zPos], [ox, oy, zPos], [0.032 * S, 0.032 * S], matBrass, { embed: 0.015 * S, parent: recoilPivot });
            });
        }
        hubGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_status', turretYaw, [0, 1.18 * S, -0.34 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, collarMesh, shaftMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([hullMesh, bustleMesh], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_turret_barrel', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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