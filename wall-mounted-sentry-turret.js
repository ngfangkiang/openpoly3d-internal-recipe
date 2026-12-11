// Asset: wall_mounted_sentry_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wall_mounted_sentry_turret',
    name: 'Wall Mounted Sentry Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'wall-back',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'wall_mount'],
    sceneTags: ['turret', 'sentry', 'wall', 'defense', 'scifi', 'space', 'security', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_olive', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin'] },
        hasShieldAndSensor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Twin Sentry', values: { colorway: 'orbital_white', accentColor: '', barrelCount: 'twin', hasShieldAndSensor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patrol Gun', values: { colorway: 'tactical_olive', accentColor: '', barrelCount: 'single', hasShieldAndSensor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Turret', values: { colorway: 'hazard_amber', accentColor: '', barrelCount: 'twin', hasShieldAndSensor: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Alert Sentry', values: { colorway: 'orbital_white', accentColor: '#00E5FF', barrelCount: 'twin', hasShieldAndSensor: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Armored Rail Sentry', values: { colorway: 'tactical_olive', accentColor: '#FF3B6B', barrelCount: 'single', hasShieldAndSensor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ceiling_security_camera', 'sci_fi_blast_door', 'wall_power_conduit_box', 'portable_deployable_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_olive', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['single', 'twin'], 'twin');
    const hasShieldAndSensor = options.hasShieldAndSensor !== undefined ? Boolean(options.hasShieldAndSensor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasShieldAndSensor, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', steel: '#B8C4D0', rubber: '#232830', glow: '#00E5FF' },
        tactical_olive: { armor: '#4F634B', frame: '#32383E', steel: '#A8B4BE', rubber: '#202428', glow: '#FF9E2C' },
        hazard_amber: { armor: '#D9942A', frame: '#353B45', steel: '#C0CAD4', rubber: '#22262E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        plateW: 0.56 * S,
        plateH: 0.62 * S,
        plateD: 0.07 * S,
        turretY: 0.06 * S,
        turretZ: 0.44 * S,
        rSlew: 0.165 * S,
        trunnionY: 0.17 * S,
        cradleHalfW: 0.155 * S,
        recW: 0.25 * S,
        recH: 0.18 * S,
        recD: 0.36 * S,
        recoilZ: 0.19 * S,
        muzzleZ: (barrelCount === 'twin' ? 0.44 : 0.48) * S,
        rBarrel: (barrelCount === 'twin' ? 0.024 : 0.034) * S,
        rOptic: 0.048 * S,
        rDrum: 0.076 * S
    });

    const matArmor = makeMat('mat_sentry_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_sentry_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_sentry_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSlew = makeMat('mat_sentry_slew', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_sentry_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_sentry_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sentry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_sentry_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 12);
            ctx2d.lineTo(i + 22, 12);
            ctx2d.lineTo(i + 6, 48);
            ctx2d.lineTo(i - 16, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, 10, h);
        ctx2d.fillRect(w - 10, 0, 10, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SENTRY-04', w * 0.5, h * 0.58, w - 56);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('AUTO-TRACK ACTIVE', w * 0.5, h * 0.82, w - 56);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sentry_armor) matByName.mat_sentry_armor.color.set(p.armor);
        if (matByName.mat_sentry_frame) matByName.mat_sentry_frame.color.set(p.frame);
        if (matByName.mat_sentry_steel) matByName.mat_sentry_steel.color.set(p.steel);
        if (matByName.mat_sentry_slew) matByName.mat_sentry_slew.color.set(p.steel);
        if (matByName.mat_sentry_rubber) matByName.mat_sentry_rubber.color.set(p.rubber);
        if (matByName.mat_sentry_glow) {
            matByName.mat_sentry_glow.color.set(g);
            setDayEmissive(matByName.mat_sentry_glow, g, 0.35);
            setNightEmissive(matByName.mat_sentry_glow, g, 1.65);
        }
    });

    const wallMountGroup = [];

    const wallGasket = markNamedPart(makeMesh(
        'sentry_wall_gasket',
        makeRoundedBox(L.plateW + 0.06 * S, L.plateH + 0.06 * S, 0.032 * S, 0.012 * S, 2, L.smooth),
        matRubber
    ));
    wallGasket.position.set(0, 0, 0.016 * S);
    animGroup.add(wallGasket);
    wallMountGroup.push(wallGasket);

    const wallPlate = markNamedPart(makeMesh(
        'sentry_wall_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.022 * S, 2, L.smooth)),
        matFrame
    ));
    wallPlate.position.set(0, 0, 0.055 * S);
    animGroup.add(wallPlate);
    wallMountGroup.push(wallPlate);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]
    ], 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`sentry_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.plateW * 0.39), sy * (L.plateH * 0.40), 0.082 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const statusHood = makeMesh(
        'sentry_status_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.075 * S, 0.055 * S, 0.014 * S, 2, L.smooth)),
        matArmor
    );
    statusHood.position.set(0, 0.23 * S, 0.095 * S);
    const statusLed = makeMesh(
        'sentry_status_led',
        makeRoundedBox(0.18 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.5),
        matGlow,
        false
    );
    statusLed.position.set(0, 0.23 * S, 0.122 * S);
    animGroup.add(statusHood, statusLed);

    const junctionBox = markNamedPart(makeMesh(
        'sentry_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.065 * S, 0.014 * S, 2, L.smooth)),
        matArmor
    ));
    junctionBox.position.set(0, -0.22 * S, 0.095 * S);
    animGroup.add(junctionBox);

    mountSurfaceDecal('sentry_wall_stencil', wallPlate, matStencil, [0.24 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0.11 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const cantileverDeck = markNamedPart(makeMesh(
        'sentry_cantilever_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.095 * S, 0.50 * S, 0.020 * S, 2, L.smooth)),
        matFrame
    ));
    cantileverDeck.position.set(0, -0.05 * S, 0.31 * S);
    animGroup.add(cantileverDeck);
    wallMountGroup.push(cantileverDeck);

    const deckCollar = makeMesh(
        'sentry_deck_collar',
        makeLatheProfile([
            [0, 0], [0.195 * S, 0], [0.195 * S, 0.042 * S], [0.175 * S, 0.058 * S], [0, 0.058 * S]
        ], 18),
        matArmor
    );
    deckCollar.position.set(0, -0.015 * S, L.turretZ);
    animGroup.add(deckCollar);

    for (const sx of [-1, 1]) {
        const brace = makeStrutBetween(
            `sentry_cantilever_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.15 * S, -0.21 * S, 0.08 * S],
            [sx * 0.12 * S, -0.075 * S, 0.43 * S],
            [0.028 * S, 0.024 * S],
            matSteel,
            { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
        );
        wallMountGroup.push(brace);

        const cablePts = [
            [sx * 0.085 * S, -0.22 * S, 0.115 * S],
            [sx * 0.11 * S, -0.17 * S, 0.21 * S],
            [sx * 0.09 * S, -0.11 * S, 0.33 * S],
            [sx * 0.06 * S, -0.06 * S, 0.40 * S]
        ];
        const cable = makeMesh(
            `sentry_power_cable_${sx > 0 ? 'l' : 'r'}`,
            makeTaperedTube(cablePts, 0.014 * S, 10, 8),
            matRubber
        );
        animGroup.add(cable);
    }

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-85, 85] },
        idleMotion: { swayAmpDeg: 35, swayHz: 0.18 }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.87, 0.46),
        0.042 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('sentry_slew_ring', slewGeo, matSlew));
    slewRing.position.set(0, -0.015 * S, 0);
    turretYawPivot.add(slewRing);
    slewGeo.dispose();

    const turntable = markNamedPart(makeMesh(
        'sentry_turntable_base',
        makeLatheProfile([
            [0, -0.02 * S], [0.16 * S, -0.02 * S], [0.17 * S, 0.02 * S],
            [0.155 * S, 0.048 * S], [0, 0.048 * S]
        ], 18),
        matArmor
    ));
    turretYawPivot.add(turntable);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.19 * S, 0.16 * S, 0.014 * S, 2, L.smooth, 0.82));
    const capGeo = makeLatheProfile([
        [0, -0.018 * S], [0.044 * S, -0.018 * S], [0.044 * S, 0.016 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`sentry_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * L.cradleHalfW, 0.115 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`sentry_trunnion_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matSteel);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.cradleHalfW + 0.022 * S), L.trunnionY, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const yawServo = makeMesh(
        'sentry_yaw_servo_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.09 * S, 0.13 * S, 0.014 * S, 2, L.smooth)),
        matArmor
    );
    yawServo.position.set(-0.195 * S, 0.065 * S, -0.02 * S);
    turretYawPivot.add(yawServo);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 35] }
    }));

    const receiver = markNamedPart(makeMesh(
        'sentry_gun_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(L.recW, L.recH, L.recD, 0.022 * S, 2, L.smooth)),
        matFrame
    ));
    receiver.position.set(0, 0.01 * S, 0.015 * S);
    barrelPitchPivot.add(receiver);

    const topCowl = markNamedPart(makeMesh(
        'sentry_top_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.recW * 0.90, 0.068 * S, L.recD * 0.88, 0.018 * S, 2, L.smooth, 0.86)),
        matArmor
    ));
    topCowl.position.set(0, 0.115 * S, 0.005 * S);
    barrelPitchPivot.add(topCowl);

    const rearBlock = makeMesh(
        'sentry_rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.14 * S, 0.08 * S, 0.016 * S, 2, L.smooth)),
        matArmor
    );
    rearBlock.position.set(0, 0.015 * S, -0.185 * S);
    barrelPitchPivot.add(rearBlock);

    const finGeo = makeRoundedBox(0.16 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`sentry_rear_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(0, -0.028 * S + i * 0.042 * S, -0.228 * S);
        barrelPitchPivot.add(fin);
    }
    finGeo.dispose();

    const opticHousing = markNamedPart(makeMesh(
        'sentry_optic_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.095 * S, 0.125 * S, 0.018 * S, 2, L.smooth)),
        matFrame
    ));
    opticHousing.position.set(0, 0.145 * S, 0.12 * S);
    barrelPitchPivot.add(opticHousing);

    const opticBezel = makeMesh(
        'sentry_optic_bezel',
        makeLatheProfile([
            [0.038 * S, 0], [L.rOptic, 0], [L.rOptic, 0.028 * S], [0.038 * S, 0.028 * S]
        ], 16),
        matSteel
    );
    opticBezel.rotation.x = Math.PI * 0.5;
    opticBezel.position.set(0, 0.145 * S, 0.172 * S);
    barrelPitchPivot.add(opticBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, 0.145 * S, 0.182 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const opticIris = makeMesh('sentry_optic_core', new THREE.SphereGeometry(0.032 * S, 12, 10), matGlow, false);
    opticIris.scale.set(1, 1, 0.45);
    corePivot.add(opticIris);

    const opticLens = makeMesh('sentry_optic_lens', new THREE.SphereGeometry(0.039 * S, 14, 10), matLens, false);
    opticLens.scale.set(1, 1, 0.35);
    opticLens.position.set(0, 0.145 * S, 0.194 * S);
    barrelPitchPivot.add(opticLens);

    buildTelescopingPiston(
        'sentry_elev_piston',
        turretYawPivot, [0, 0.025 * S, -0.145 * S],
        barrelPitchPivot, [0, -0.055 * S, -0.055 * S],
        [0.022 * S, 0.013 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 1.55 }
    );

    if (hasShieldAndSensor) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.21 * S, 0.26 * S, 0.012 * S, 2, L.smooth, 0.88));
        for (const sx of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`sentry_blast_shield_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sx * 0.168 * S, 0.045 * S, 0.055 * S);
            shield.rotation.z = -sx * 0.12;
            barrelPitchPivot.add(shield);

            const mountStrut = makeStrutBetween(
                `sentry_shield_mount_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.115 * S, 0.035 * S, 0.055 * S],
                [sx * 0.165 * S, 0.045 * S, 0.055 * S],
                0.018 * S,
                matSteel,
                { embed: 0.015 * S, radialSeg: 8, parent: barrelPitchPivot }
            );
            if (sx > 0) {
                mountSurfaceDecal('sentry_shield_decal', shield, matStencil, [0.17 * S, 0.085 * S], {
                    face: '+x', surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
                });
            }
            void mountStrut;
        }
        shieldGeo.dispose();

        const drumGeo = makeLatheProfile([
            [0, -0.085 * S], [L.rDrum * 0.88, -0.085 * S], [L.rDrum, -0.068 * S],
            [L.rDrum, 0.068 * S], [L.rDrum * 0.88, 0.085 * S], [0, 0.085 * S]
        ], 16);
        drumGeo.rotateZ(Math.PI * 0.5);
        const ammoDrum = markNamedPart(makeMesh('sentry_ammo_drum', drumGeo, matArmor));
        ammoDrum.position.set(0, -0.13 * S, 0.02 * S);
        barrelPitchPivot.add(ammoDrum);
        drumGeo.dispose();

        const feedChute = makeMesh(
            'sentry_feed_chute',
            makeRoundedBox(0.085 * S, 0.07 * S, 0.09 * S, 0.012 * S, 1, 2.5),
            matFrame
        );
        feedChute.position.set(0, -0.075 * S, 0.02 * S);
        barrelPitchPivot.add(feedChute);

        const laserPod = markNamedPart(makeMesh(
            'sentry_laser_rangefinder',
            bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.14 * S, 0.010 * S, 2, L.smooth)),
            matArmor
        ));
        laserPod.position.set(0.095 * S, 0.168 * S, 0.07 * S);
        const laserTip = makeMesh('sentry_laser_emitter', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 10), matGlow, false);
        laserTip.rotation.x = Math.PI * 0.5;
        laserTip.position.set(0.095 * S, 0.168 * S, 0.142 * S);
        barrelPitchPivot.add(laserPod, laserTip);
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0.01 * S, L.recoilZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.075 * S, 0] }
    }));

    const barrelOffsets = barrelCount === 'twin' ? [-0.068 * S, 0.068 * S] : [0];
    const barrelLen = barrelCount === 'twin' ? 0.37 * S : 0.41 * S;
    const shroudLen = barrelCount === 'twin' ? 0.17 * S : 0.22 * S;

    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.32, 0], [L.rBarrel * 1.32, 0.06 * S],
        [L.rBarrel, 0.075 * S], [L.rBarrel, barrelLen], [L.rBarrel * 1.18, barrelLen],
        [L.rBarrel * 1.18, barrelLen + 0.025 * S], [0, barrelLen + 0.025 * S]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rBarrel * 2.9, L.rBarrel * 2.7, shroudLen, 0.010 * S, 2, L.smooth
    ));
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rBarrel * 2.5, L.rBarrel * 2.3, 0.075 * S, 0.008 * S, 1, 2.5
    ));

    for (const [idx, bx] of barrelOffsets.entries()) {
        const tag = barrelCount === 'twin' ? (bx > 0 ? 'l' : 'r') : 'main';
        const shroud = markNamedPart(makeMesh(`sentry_barrel_shroud_${tag}`, shroudGeo, matArmor));
        shroud.position.set(bx, 0, shroudLen * 0.44);
        const tube = markNamedPart(makeMesh(`sentry_barrel_tube_${tag}`, tubeGeo, matSteel));
        tube.position.set(bx, 0, -0.015 * S);
        const brake = makeMesh(`sentry_muzzle_brake_${tag}`, brakeGeo, matFrame);
        brake.position.set(bx, 0, barrelLen + 0.02 * S);
        recoilPivot.add(shroud, tube, brake);
        void idx;
    }
    tubeGeo.dispose();
    shroudGeo.dispose();
    brakeGeo.dispose();

    if (barrelCount === 'twin') {
        const yoke = makeMesh(
            'sentry_barrel_yoke',
            bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.056 * S, 0.042 * S, 0.010 * S, 2, L.smooth)),
            matFrame
        );
        yoke.position.set(0, 0, 0.22 * S);
        recoilPivot.add(yoke);
    } else {
        const underRail = makeMesh(
            'sentry_underbarrel_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.28 * S, 0.008 * S, 1, 2.5)),
            matFrame
        );
        underRail.position.set(0, -0.048 * S, 0.14 * S);
        recoilPivot.add(underRail);
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, -0.22 * S, 0.02 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('optic_rail', barrelPitchPivot, [0, 0.195 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(wallMountGroup, { name: 'col_sentry_wall_mount', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_sentry_head', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_sentry_barrels', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'wall-back',
        rigMetrics: {}
    });
}