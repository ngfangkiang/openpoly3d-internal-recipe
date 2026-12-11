// Asset: flame_jet_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: Octagonal plinth, 360-deg yaw turret, pitching recoil flame nozzles, pressurized tanks, telescoping piston

export const meta = {
    id: 'flame_jet_turret',
    name: 'Flame Jet Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'flame_emitter', 'night_beacon'],
    sceneTags: ['turret', 'flame', 'flamethrower', 'tower_defense', 'defense', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_crimson', options: ['hazard_crimson', 'industrial_amber', 'iron_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        nozzleStyle: { type: 'select', group: 'structure', default: 'twin_jet', options: ['twin_jet', 'single_heavy'] },
        hasFuelTanksAndShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Twin-Jet Turret', values: { colorway: 'hazard_crimson', accentColor: '', barrelLength: 1.0, nozzleStyle: 'twin_jet', hasFuelTanksAndShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Burner', values: { colorway: 'industrial_amber', accentColor: '', barrelLength: 0.8, nozzleStyle: 'single_heavy', hasFuelTanksAndShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Iron Inferno', values: { colorway: 'iron_forge', accentColor: '', barrelLength: 1.25, nozzleStyle: 'twin_jet', hasFuelTanksAndShield: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ignition Active', values: { colorway: 'hazard_crimson', accentColor: '#FF6A1A', barrelLength: 1.05, nozzleStyle: 'twin_jet', hasFuelTanksAndShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Siege Flamer', values: { colorway: 'industrial_amber', accentColor: '#00E5FF', barrelLength: 1.15, nozzleStyle: 'single_heavy', hasFuelTanksAndShield: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cryo_beam_turret', 'missile_pod_bunker', 'fuel_depot_silo', 'reinforced_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_crimson', 'industrial_amber', 'iron_forge'], 'hazard_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.25, 1.0);
    const nozzleStyle = pick(options.nozzleStyle, ['twin_jet', 'single_heavy'], 'twin_jet');
    const hasFuelTanksAndShield = options.hasFuelTanksAndShield !== undefined ? Boolean(options.hasFuelTanksAndShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, nozzleStyle, hasFuelTanksAndShield, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_crimson: { armor: '#C93B4B', tank: '#E69B35', steel: '#3A414A', brass: '#D4A24C', stone: '#68707C', glow: '#FF7A1A' },
        industrial_amber: { armor: '#D68E2E', tank: '#C8443A', steel: '#363D46', brass: '#B8C4D0', stone: '#626A75', glow: '#FF9E2C' },
        iron_forge: { armor: '#46505E', tank: '#B85A32', steel: '#2C313A', brass: '#D4A24C', stone: '#58606B', glow: '#FF5522' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelLen: barrelLength * S,
        rPlinth: 1.16 * S,
        plinthH: 0.24 * S,
        shaftW: 1.06 * S,
        shaftH: 0.86 * S,
        shaftD: 1.06 * S,
        slewH: 0.14 * S,
        yawPivotY: (0.24 + 0.86 + 0.12) * S,
        deckH: 0.14 * S,
        housingW: 0.86 * S,
        housingH: 0.46 * S,
        housingD: 0.94 * S,
        housingTopY: (0.14 + 0.46) * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.12 * S,
        cradleInnerHalfW: 0.29 * S,
        recoilStroke: 0.12 * S,
        rTank: 0.17 * S,
        tankH: 0.62 * S,
        muzzleZ: (0.26 + barrelLength * 0.98) * S
    });

    const matStone = makeMat('mat_turret_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.42, microKind: 'panel_lines' });
    const matDarkSteel = makeMat('mat_turret_steel', 'metal_hardware', { color: pal.steel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal' });
    const matSlewRing = makeMat('mat_turret_slew', 'metal_hardware', { color: pal.steel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_turret_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matTank = makeMat('mat_turret_tank', 'secondary_trim', { color: pal.tank, roughness: 0.32, metalness: 0.34, hdrMetalness: 0.58 });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', { color: '#272B32', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_tank) matByName.mat_turret_tank.color.set(p.tank);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_slew) matByName.mat_turret_slew.color.set(p.steel);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_stone) matByName.mat_turret_stone.color.set(p.stone);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.36);
            setNightEmissive(matByName.mat_turret_glow, g, 1.65);
        }
    });

    // 1. Octagonal Reinforced Base Plinth & Buttresses (Static on animGroup)
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.032 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('turret_base_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const shaftBaseY = L.plinthH - 0.02 * S;
    const shaftMesh = markNamedPart(makeMesh('turret_pedestal_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.05 * S, 2, 2.45, 0.90)), matDarkSteel));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.32 * S, 0.028 * S, 2, 2.5, 0.72));
    const boltGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.036 * S], [0.038 * S, 0.048 * S], [0, 0.048 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const dirX = Math.cos(ang);
        const dirZ = Math.sin(ang);
        const buttress = makeMesh(`base_buttress_${i + 1}`, buttressGeo, matArmor);
        buttress.position.set(dirX * 0.64 * S, L.plinthH + 0.19 * S, dirZ * 0.64 * S);
        buttress.rotation.y = Math.atan2(dirX, dirZ);
        const bolt = makeMesh(`base_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(dirX * 0.88 * S, L.plinthH - 0.004 * S, dirZ * 0.88 * S);
        animGroup.add(buttress, bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Recessed Front Service Hatch + 512px Hazard Flame Stencil on Tapered Pedestal
    const hatchGeo = makeRecessedPanel(0.58 * S, 0.52 * S, 0.14 * S, 0.065 * S, 0.075 * S, 0.015 * S);
    const frontHatch = markNamedPart(makeMesh('pedestal_service_hatch', hatchGeo, matArmor));
    mountOnBounds(frontHatch, shaftMesh, '+z', 0.015 * S, [0, -0.02 * S, 0], animGroup);
    hatchGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_turret_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A528';
        for (let sx = -w; sx < w * 2; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 28, 0);
            ctx2d.lineTo(sx - 24, 58); ctx2d.lineTo(sx - 52, 58);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 58); ctx2d.lineTo(sx + 28, h - 58);
            ctx2d.lineTo(sx - 24, h); ctx2d.lineTo(sx - 52, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#FF6A1A';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.44, w * 0.62, h * 0.68);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.78, w * 0.38, h * 0.68);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.44, w * 0.5, h * 0.22);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFE066';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.38);
        ctx2d.quadraticCurveTo(w * 0.60, h * 0.52, w * 0.55, h * 0.66);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.70, w * 0.45, h * 0.66);
        ctx2d.quadraticCurveTo(w * 0.40, h * 0.52, w * 0.5, h * 0.38);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLAME JET', w * 0.5, h * 0.85, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('pedestal_hazard_stencil', frontHatch, matHazardDecal, [0.43 * S, 0.37 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Pedestal Cooling Louvers (Back-3/4 Polish)
    const louverGeo = makeRoundedBox(0.62 * S, 0.048 * S, 0.08 * S, 0.01 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const louver = makeMesh(`pedestal_rear_louver_${li + 1}`, louverGeo, matBrass);
        louver.position.set(0, shaftBaseY + 0.22 * S + li * 0.14 * S, -(L.shaftD * 0.48 + 0.02 * S));
        louver.rotation.x = 0.24;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Static Asymmetric Low-Profile Fuel Intake Flange (-X side, strictly below yawPivotY - 0.30*S)
    const intakeY = shaftBaseY + 0.36 * S;
    const intakeGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.10 * S, 0.16 * S], [0.15 * S, 0.16 * S], [0.15 * S, 0.21 * S], [0, 0.21 * S]
    ], 12);
    const intakePipe = markNamedPart(makeMesh('base_fuel_intake_flange', intakeGeo, matBrass));
    intakePipe.rotation.z = Math.PI * 0.5;
    intakePipe.position.set(-L.shaftW * 0.46, intakeY, 0);
    animGroup.add(intakePipe);
    intakeGeo.dispose();

    const intakeValveRim = makeMesh('base_intake_valve_rim', new THREE.TorusGeometry(0.085 * S, 0.016 * S, 8, 14), matArmor);
    intakeValveRim.rotation.x = Math.PI * 0.5;
    intakeValveRim.position.set(-L.shaftW * 0.5 - 0.08 * S, intakeY + 0.14 * S, 0);
    animGroup.add(intakeValveRim);
    makeStrutBetween('base_intake_valve_stem', [-L.shaftW * 0.5 - 0.08 * S, intakeY, 0], [-L.shaftW * 0.5 - 0.08 * S, intakeY + 0.14 * S, 0], 0.022 * S, matDarkSteel, { parent: animGroup, embed: 0.015 * S });

    // Heavy Toothed Slew Ring Collar (aoAxis: 'radial_y')
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, 0.55 * S, 0.48 * S, 0.46), L.slewH, 0.016 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matSlewRing));
    slewRing.position.set(0, L.yawPivotY - L.slewH * 0.55, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // 2. 360-Degree Rotating Turret Yaw Assembly
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.56 * S, 0.04 * S], [0.52 * S, L.deckH], [0, L.deckH]
    ], 16);
    const deckMesh = markNamedPart(makeMesh('turret_turntable_deck', deckGeo, matSlewRing));
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    const housingMesh = markNamedPart(makeMesh('turret_armored_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.055 * S, 2, 2.45, 0.88)), matArmor));
    housingMesh.position.set(0, L.deckH + L.housingH * 0.46, -0.10 * S);
    turretYawPivot.add(housingMesh);

    const rearPumpBox = makeMesh('turret_rear_pump_module', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.30 * S, 0.035 * S, 2, 2.5)), matDarkSteel);
    rearPumpBox.position.set(0, L.deckH + 0.24 * S, -0.58 * S);
    turretYawPivot.add(rearPumpBox);

    // Top Armored Hatch & Asymmetric Beacon Mast (+X side)
    const topHatch = makeMesh('turret_top_hatch', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.20 * S, 0.06 * S], [0, 0.07 * S]], 12), matDarkSteel);
    topHatch.position.set(-0.08 * S, L.housingTopY - 0.02 * S, -0.18 * S);
    turretYawPivot.add(topHatch);

    const mastBase = makeMesh('turret_beacon_mast', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.05 * S, 0.14 * S], [0.068 * S, 0.16 * S], [0, 0.16 * S]], 10), matBrass);
    mastBase.position.set(0.28 * S, L.housingTopY - 0.03 * S, -0.28 * S);
    const beaconDome = markNamedPart(makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false));
    beaconDome.position.set(0.28 * S, L.housingTopY + 0.15 * S, -0.28 * S);
    turretYawPivot.add(mastBase, beaconDome);

    // Twin U-Shaped Trunnion Cheeks & Bearing Caps carrying barrel_pitch_pivot
    const cheekPts = [
        [-0.24 * S, 0], [0.28 * S, 0], [0.24 * S, 0.46 * S], [0.04 * S, 0.50 * S], [-0.20 * S, 0.34 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.068 * S, 0.065 * S], [0, 0.065 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`trunnion_cheek_${tag}`, cheekGeo, matDarkSteel);
        cheek.position.set(sgn * (L.cradleInnerHalfW + 0.065 * S), L.deckH - 0.02 * S, L.trunnionLocalZ - 0.02 * S);
        const cap = makeMesh(`trunnion_cap_${tag}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleInnerHalfW + 0.115 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cheek, cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Optional Pressurized Fuel Tanks, Hoses, Pressure Gauge & Front Heat Shield
    if (hasFuelTanksAndShield) {
        const tankGeo = makeLatheProfile([
            [0, -L.tankH * 0.5],
            [L.rTank * 0.65, -L.tankH * 0.48],
            [L.rTank, -L.tankH * 0.36],
            [L.rTank, L.tankH * 0.36],
            [L.rTank * 0.68, L.tankH * 0.48],
            [L.rTank * 0.32, L.tankH * 0.53],
            [0, L.tankH * 0.54]
        ], 16);
        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.012 * S, 0.018 * S, 8, 16);
        bandGeo.rotateX(Math.PI * 0.5);
        const sightGeo = makeRoundedBox(0.036 * S, 0.28 * S, 0.055 * S, 0.008 * S, 1, 2.5);
        const shieldWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.075 * S, 0.018 * S, 2, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tx = sgn * 0.56 * S;
            const ty = L.deckH + 0.34 * S;
            const tz = -0.34 * S;

            const tank = markNamedPart(makeMesh(`fuel_tank_${tag}`, tankGeo, matTank));
            tank.position.set(tx, ty, tz);
            tank.rotation.z = -sgn * 0.10;
            turretYawPivot.add(tank);

            for (const by of [-0.14 * S, 0.14 * S]) {
                const band = makeMesh(`fuel_tank_band_${tag}_${by > 0 ? 'top' : 'bot'}`, bandGeo, matBrass);
                band.position.set(tx, ty + by, tz);
                band.rotation.z = -sgn * 0.10;
                turretYawPivot.add(band);
                makeStrutBetween(`tank_mount_${tag}_${by > 0 ? 'top' : 'bot'}`, [sgn * 0.38 * S, ty + by, tz], [tx, ty + by, tz], 0.03 * S, matDarkSteel, { parent: turretYawPivot, embed: 0.025 * S });
            }

            const sight = makeMesh(`fuel_sight_glass_${tag}`, sightGeo, matGlow, false);
            sight.position.set(tx + sgn * (L.rTank - 0.004 * S), ty, tz + 0.03 * S);
            sight.rotation.z = -sgn * 0.10;
            turretYawPivot.add(sight);

            const hoseGeo = makeTaperedTube([
                [tx - sgn * 0.04 * S, ty + L.tankH * 0.42, tz],
                [tx - sgn * 0.10 * S, ty + L.tankH * 0.54, tz + 0.14 * S],
                [sgn * 0.32 * S, L.deckH + 0.44 * S, -0.08 * S],
                [sgn * 0.24 * S, L.trunnionLocalY - 0.06 * S, L.trunnionLocalZ - 0.04 * S]
            ], 0.032 * S, 12, 8);
            turretYawPivot.add(makeMesh(`fuel_feed_hose_${tag}`, hoseGeo, matRubber));
            hoseGeo.dispose();

            const shield = markNamedPart(makeMesh(`heat_shield_wing_${tag}`, shieldWingGeo, matArmor));
            shield.position.set(sgn * (L.cradleInnerHalfW + 0.20 * S), L.trunnionLocalY + 0.02 * S, L.trunnionLocalZ + 0.26 * S);
            shield.rotation.y = sgn * 0.36;
            turretYawPivot.add(shield);
            makeStrutBetween(`shield_brace_${tag}`, [sgn * (L.cradleInnerHalfW + 0.08 * S), L.trunnionLocalY, L.trunnionLocalZ + 0.08 * S], [sgn * (L.cradleInnerHalfW + 0.18 * S), L.trunnionLocalY + 0.02 * S, L.trunnionLocalZ + 0.24 * S], 0.028 * S, matDarkSteel, { parent: turretYawPivot, embed: 0.02 * S });
        }
        tankGeo.dispose();
        bandGeo.dispose();
        sightGeo.dispose();
        shieldWingGeo.dispose();

        // Circular Rear Pressure Gauge (256px clipCircle + shape: 'circle')
        const gaugeHousingGeo = makeLatheProfile([[0, -0.04 * S], [0.115 * S, -0.04 * S], [0.115 * S, 0.035 * S], [0.095 * S, 0.045 * S], [0, 0.045 * S]], 16);
        gaugeHousingGeo.rotateX(-Math.PI * 0.5);
        const gaugeHousing = makeMesh('rear_pressure_gauge_housing', gaugeHousingGeo, matBrass);
        gaugeHousing.position.set(0, L.deckH + 0.26 * S, -0.74 * S);
        turretYawPivot.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_turret_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6EDF5';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#FF4D2A';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('rear_pressure_gauge_dial', gaugeHousing, matGaugeDial, [0.165 * S, 0.165 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
        });
    }

    // 3. Barrel Pitch Pivot & Recoil Slide Assembly
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const receiverW = L.cradleInnerHalfW * 1.82;
    const receiverMesh = markNamedPart(makeMesh('flame_receiver_cradle', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.34 * S, 0.54 * S, 0.036 * S, 2, 2.5)), matDarkSteel));
    receiverMesh.position.set(0, 0, 0.06 * S);
    barrelPitchPivot.add(receiverMesh);

    // Side Cooling Fins & Top Flame-Optic Sensor Rail
    const finGeo = makeRoundedBox(0.045 * S, 0.22 * S, 0.035 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        for (let fi = 0; fi < 3; fi++) {
            const fin = makeMesh(`receiver_cool_fin_${sgn > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matBrass);
            fin.position.set(sgn * (receiverW * 0.5 + 0.012 * S), 0.01 * S, -0.06 * S + fi * 0.11 * S);
            barrelPitchPivot.add(fin);
        }
    }
    finGeo.dispose();

    const opticRail = makeMesh('flame_optic_sensor', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.32 * S, 0.02 * S, 2, 2.5)), matArmor);
    opticRail.position.set(0, 0.21 * S, 0.08 * S);
    const opticLens = makeMesh('flame_optic_lens', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    opticLens.position.set(0, 0.21 * S, 0.23 * S);
    barrelPitchPivot.add(opticRail, opticLens);

    // Articulated Telescoping Elevation Piston (look_at_pair)
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot, [0, L.deckH + 0.04 * S, 0.34 * S],
        barrelPitchPivot, [0, -0.15 * S, 0.24 * S],
        [0.044 * S, 0.025 * S],
        { cylinder: matDarkSteel, rod: matBrass },
        { embed: 0.02 * S, maxStrokeRatio: 0.55 }
    );

    // Prismatic Recoil Pivot for Flame Jet Barrels
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.26 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const buildFlameBarrel = (namePrefix, xOffset, rTube, len) => {
        const pipeGeo = makeLatheProfile([
            [0, -0.08 * S], [rTube * 1.15, -0.08 * S], [rTube * 1.15, 0.08 * S],
            [rTube, 0.10 * S], [rTube, len * 0.72],
            [rTube * 1.24, len * 0.75], [rTube * 1.24, len * 0.80],
            [rTube * 1.05, len * 0.82], [rTube * 1.48, len * 0.96],
            [rTube * 1.42, len], [rTube * 0.72, len], [rTube * 0.58, len * 0.84], [0, len * 0.84]
        ], 14);
        pipeGeo.rotateX(Math.PI * 0.5);
        const barrel = markNamedPart(makeMesh(`${namePrefix}_barrel`, pipeGeo, matDarkSteel));
        barrel.position.set(xOffset, 0, 0);
        recoilPivot.add(barrel);
        pipeGeo.dispose();

        const nozzleCollarGeo = new THREE.TorusGeometry(rTube * 1.36, 0.022 * S, 8, 14);
        const collar = makeMesh(`${namePrefix}_nozzle_ring`, nozzleCollarGeo, matBrass);
        collar.position.set(xOffset, 0, len * 0.92);
        recoilPivot.add(collar);
        nozzleCollarGeo.dispose();

        const shroudRingGeo = new THREE.TorusGeometry(rTube * 1.22, 0.018 * S, 8, 14);
        for (const frac of [0.26, 0.50]) {
            const ring = makeMesh(`${namePrefix}_shroud_${Math.round(frac * 100)}`, shroudRingGeo, matArmor);
            ring.position.set(xOffset, 0, len * frac);
            recoilPivot.add(ring);
        }
        shroudRingGeo.dispose();

        // Under-slung Pilot Flame Igniter Prong & Glowing Spark Core
        const igniterTubeGeo = makeTaperedTube([
            [xOffset, -rTube * 1.05, len * 0.58],
            [xOffset, -rTube * 1.45, len * 0.78],
            [xOffset, -rTube * 1.12, len * 1.02]
        ], 0.018 * S, 8, 8);
        recoilPivot.add(makeMesh(`${namePrefix}_igniter_arm`, igniterTubeGeo, matBrass));
        igniterTubeGeo.dispose();

        const igniterTip = makeMesh(`${namePrefix}_pilot_glow`, new THREE.SphereGeometry(0.032 * S, 8, 8), matGlow, false);
        igniterTip.position.set(xOffset, -rTube * 1.02, len * 1.03);
        recoilPivot.add(igniterTip);

        const boreGlow = makeMesh(`${namePrefix}_bore_core`, new THREE.SphereGeometry(rTube * 0.52, 10, 8), matGlow, false);
        boreGlow.position.set(xOffset, 0, len * 0.86);
        recoilPivot.add(boreGlow);
    };

    if (nozzleStyle === 'twin_jet') {
        buildFlameBarrel('jet_l', 0.135 * S, 0.078 * S, L.barrelLen * 0.94);
        buildFlameBarrel('jet_r', -0.135 * S, 0.078 * S, L.barrelLen * 0.94);
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.07 * S, 0.02 * S, 2, 2.5));
        for (const frac of [0.36, 0.70]) {
            const yoke = makeMesh(`twin_barrel_yoke_${Math.round(frac * 100)}`, yokeGeo, matArmor);
            yoke.position.set(0, 0, L.barrelLen * frac);
            recoilPivot.add(yoke);
        }
        yokeGeo.dispose();
    } else {
        buildFlameBarrel('jet_heavy', 0, 0.128 * S, L.barrelLen * 0.96);
        const dorsalPipeGeo = makeTaperedTube([
            [0, 0.16 * S, 0.04 * S],
            [0, 0.21 * S, L.barrelLen * 0.35],
            [0, 0.19 * S, L.barrelLen * 0.76],
            [0, 0.14 * S, L.barrelLen * 0.86]
        ], 0.026 * S, 10, 8);
        recoilPivot.add(makeMesh('heavy_dorsal_gas_pipe', dorsalPipeGeo, matBrass));
        dorsalPipeGeo.dispose();
    }

    // 4. Strongly-Bound Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen * 0.98], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.shaftW * 0.46 - 0.21 * S, intakeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', turretYawPivot, [-0.08 * S, L.housingTopY + 0.05 * S, -0.18 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, shaftMesh, slewRing], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, housingMesh, receiverMesh], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}