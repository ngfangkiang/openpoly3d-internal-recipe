// Asset: tactical_exosuit_dual_gauntlet_rig | Pack: fps_hands_pack | OpenPoly3D V1.0 Recipe
// First-person tactical exosuit dual-gauntlet viewmodel rig (-Z forward, camera-origin locked, 22-bone tactile hands).
// Features asymmetric left pilot-facing wrist HUD (512px telemetry), right optical laser module, and tiered exo-servo plating.

export const meta = {
    id: 'tactical_exosuit_dual_gauntlet_rig',
    name: 'Tactical Exosuit Dual-Gauntlet Rig',
    pack: 'fps_hands_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['first_person_hands', 'equippable_sockets', 'wrist_hud', 'exo_servos'],
    sceneTags: ['fps', 'hands', 'exosuit', 'gauntlet', 'tactical', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_titanium', options: ['aegis_titanium', 'hazard_foundry', 'obsidian_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpread: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        armorPlating: { type: 'select', group: 'structure', default: 'heavy_exo', options: ['light_recon', 'standard', 'heavy_exo'] },
        hasWristHud: { type: 'boolean', group: 'structure', default: true },
        handPose: { type: 'select', group: 'state', default: 'pistol_grip', options: ['pistol_grip', 'rifle_c_clamp', 'melee_fist', 'relaxed', 'open_inspect'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Aegis Heavy Exo',
            values: { colorway: 'aegis_titanium', accentColor: '', armSpread: 0.36, armorPlating: 'heavy_exo', hasWristHud: true, handPose: 'pistol_grip', nightMode: false }
        },
        compact_min: {
            label: 'Compact Recon CQB',
            values: { colorway: 'obsidian_recon', accentColor: '', armSpread: 0.30, armorPlating: 'light_recon', hasWristHud: false, handPose: 'melee_fist', nightMode: false }
        },
        grand_max: {
            label: 'Wide Foundry Rifle Rig',
            values: { colorway: 'hazard_foundry', accentColor: '', armSpread: 0.44, armorPlating: 'heavy_exo', hasWristHud: true, handPose: 'rifle_c_clamp', nightMode: false }
        },
        night_or_state: {
            label: 'Night Ops Telemetry',
            values: { colorway: 'obsidian_recon', accentColor: '#00E5FF', armSpread: 0.38, armorPlating: 'standard', hasWristHud: true, handPose: 'pistol_grip', nightMode: true }
        },
        alt_silhouette: {
            label: 'Standard Open Inspect',
            values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', armSpread: 0.34, armorPlating: 'standard', hasWristHud: false, handPose: 'open_inspect', nightMode: false }
        }
    },
    relatedAssets: ['tactical_pulse_rifle', 'combat_vibro_blade', 'exo_battery_cell', 'vanguard_exo_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, buildArticulatedHand,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_titanium', 'hazard_foundry', 'obsidian_recon'], 'aegis_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpread = clamp(options.armSpread, 0.30, 0.44, 0.36);
    const armorPlating = pick(options.armorPlating, ['light_recon', 'standard', 'heavy_exo'], 'heavy_exo');
    const hasWristHud = options.hasWristHud !== undefined ? Boolean(options.hasWristHud) : true;
    const handPose = pick(options.handPose, ['pistol_grip', 'rifle_c_clamp', 'melee_fist', 'relaxed', 'open_inspect'], 'pistol_grip');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, armSpread, armorPlating, hasWristHud, handPose, nightMode });

    const PALETTES = {
        aegis_titanium: {
            glove: '#2B313C',
            armor: '#BCC8D4',
            frame: '#3A424E',
            piston: '#CBD5E1',
            pad: '#47505E',
            trim: '#2F6FD6',
            glow: '#00E5FF'
        },
        hazard_foundry: {
            glove: '#2E323A',
            armor: '#E5A32E',
            frame: '#2B3038',
            piston: '#B8C4D0',
            pad: '#444A54',
            trim: '#C93B4B',
            glow: '#FF9E2C'
        },
        obsidian_recon: {
            glove: '#1D2129',
            armor: '#3C434F',
            frame: '#232831',
            piston: '#8F9AA8',
            pad: '#2D333E',
            trim: '#3B8C5A',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        halfSpread: armSpread * 0.5,
        armY: -0.24,
        armZ: -0.27,
        forearmLen: 0.30,
        rForearm: 0.052,
        rPiston: 0.0075,
        rBolt: 0.0055,
        rLens: 0.009,
        handScale: 1.06,
        isHeavy: armorPlating === 'heavy_exo',
        isStandardOrHeavy: armorPlating !== 'light_recon'
    });

    const matGlove = makeMat('mat_exo_glove', 'secondary_trim', {
        color: pal.glove, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_exo_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_exo_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'carbon_weave'
    });
    const matPiston = makeMat('mat_exo_piston', 'metal_hardware', {
        color: pal.piston, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_exo_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.76, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matTrim = makeMat('mat_exo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.14
    });
    const matGlass = makeMat('mat_exo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_exo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exo_glove) matByName.mat_exo_glove.color.set(p.glove);
        if (matByName.mat_exo_armor) matByName.mat_exo_armor.color.set(p.armor);
        if (matByName.mat_exo_frame) matByName.mat_exo_frame.color.set(p.frame);
        if (matByName.mat_exo_piston) matByName.mat_exo_piston.color.set(p.piston);
        if (matByName.mat_exo_pad) matByName.mat_exo_pad.color.set(p.pad);
        if (matByName.mat_exo_trim) matByName.mat_exo_trim.color.set(p.trim);
        if (matByName.mat_exo_glow) {
            matByName.mat_exo_glow.color.set(g);
            setDayEmissive(matByName.mat_exo_glow, g, 0.38);
            setNightEmissive(matByName.mat_exo_glow, g, 1.45);
        }
    });

    const sleeveGeo = makeLatheProfile([
        [0, 0],
        [L.rForearm * 1.14, 0],
        [L.rForearm * 1.10, L.forearmLen * 0.38],
        [L.rForearm * 0.96, L.forearmLen * 0.78],
        [L.rForearm * 0.88, L.forearmLen],
        [0, L.forearmLen]
    ], 16);
    sleeveGeo.rotateX(-Math.PI * 0.5);

    const rearCapGeo = makeLatheProfile([
        [0, 0],
        [L.rForearm * 1.18, 0],
        [L.rForearm * 1.18, 0.022],
        [0, 0.022]
    ], 14);
    rearCapGeo.rotateX(-Math.PI * 0.5);

    const cuffCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rForearm * 1.24, 0],
        [L.rForearm * 1.22, 0.032],
        [0, 0.032]
    ], 14);
    cuffCollarGeo.rotateX(-Math.PI * 0.5);

    const wristCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rForearm * 1.04, 0],
        [L.rForearm * 1.00, 0.026],
        [0, 0.026]
    ], 14);
    wristCollarGeo.rotateX(-Math.PI * 0.5);

    const vambraceW = L.isHeavy ? L.rForearm * 2.38 : L.rForearm * 2.18;
    const vambraceH = L.isHeavy ? L.rForearm * 1.16 : L.rForearm * 1.02;
    const vambraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(vambraceW, vambraceH, L.forearmLen * 0.68, 0.014, 2, 2.55));
    const underGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rForearm * 1.88, L.rForearm * 0.72, L.forearmLen * 0.58, 0.011, 2, 2.45));
    const knuckleGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rForearm * 1.92, 0.024, 0.044, 0.007, 2, 2.4));
    const inboardVentGeo = makeRecessedPanel(0.018, 0.034, 0.088, 0.005, 0.007, 0.003, { upAxis: '+x' });
    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.024, 0.032, 0.005, 1, 2.35));
    const boltGeo = makeFaceted(makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.007], [0, 0.007]
    ], 6));
    const ledStripGeo = makeRoundedBox(0.010, 0.010, 0.048, 0.003, 1, 2.3);
    const capPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.028, 0.096, 0.007, 2, 2.4));
    const capGlowGeo = makeRoundedBox(0.008, 0.010, 0.056, 0.003, 1, 2.2);
    const stripeGeo = makeRoundedBox(vambraceW * 0.82, 0.008, 0.024, 0.002, 1, 2.2);

    let hudHost = animGroup;
    let rightArmPivot = null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, animGroup, [sgn * L.halfSpread, L.armY, L.armZ], {
            role: 'fps_arm', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 28], y: [-15, 15], z: [-12, 12] }
        }));
        if (side === 'r') rightArmPivot = armPivot;

        const sleeve = markNamedPart(makeMesh(`exo_sleeve_${side}`, sleeveGeo, matGlove));
        const rearCap = makeMesh(`exo_rear_cap_${side}`, rearCapGeo, matFrame);
        rearCap.position.set(0, 0, 0.008);

        const cuffCollar = makeMesh(`exo_cuff_collar_${side}`, cuffCollarGeo, matPad);
        cuffCollar.position.set(0, 0, -0.018);

        const wristCollar = makeMesh(`exo_wrist_collar_${side}`, wristCollarGeo, matFrame);
        wristCollar.position.set(0, 0, -L.forearmLen + 0.028);

        const vambrace = markNamedPart(makeMesh(`exo_vambrace_${side}`, vambraceGeo, matArmor));
        vambrace.position.set(0, 0.024, -L.forearmLen * 0.52);

        const underGuard = makeMesh(`exo_underguard_${side}`, underGuardGeo, matFrame);
        underGuard.position.set(0, -0.036, -L.forearmLen * 0.50);

        const knuckleGuard = makeMesh(`exo_wrist_guard_${side}`, knuckleGuardGeo, matArmor);
        knuckleGuard.position.set(0, 0.036, -L.forearmLen * 0.89);

        const trimStripe = makeMesh(`exo_trim_stripe_${side}`, stripeGeo, matTrim);
        trimStripe.position.set(0, 0.024 + vambraceH * 0.5 + 0.002, -L.forearmLen * 0.28);

        const inboardVent = makeMesh(`exo_inboard_vent_${side}`, inboardVentGeo, matPad);
        inboardVent.position.set(-sgn * (L.rForearm + 0.004), -0.002, -L.forearmLen * 0.52);
        if (side === 'r') inboardVent.rotation.y = Math.PI;

        armPivot.add(sleeve, rearCap, cuffCollar, wristCollar, vambrace, underGuard, knuckleGuard, trimStripe, inboardVent);

        const outboardX = sgn * (L.rForearm + 0.018);
        const servoRearZ = -0.055;
        const servoFrontZ = -L.forearmLen * 0.84;

        const trunnionRear = makeMesh(`exo_trunnion_rear_${side}`, trunnionGeo, matFrame);
        trunnionRear.position.set(outboardX - sgn * 0.004, 0.022, servoRearZ);
        const trunnionFront = makeMesh(`exo_trunnion_front_${side}`, trunnionGeo, matFrame);
        trunnionFront.position.set(outboardX - sgn * 0.004, 0.020, servoFrontZ);
        armPivot.add(trunnionRear, trunnionFront);

        makeStrutBetween(`exo_servo_primary_${side}`, [outboardX, 0.022, servoRearZ], [outboardX, 0.020, servoFrontZ], L.rPiston, matPiston, {
            parent: armPivot, embed: 0.010, radialSeg: 8
        });

        for (const [bIdx, bZ] of [servoRearZ, servoFrontZ].entries()) {
            const bolt = makeMesh(`exo_bolt_${side}_${bIdx}`, boltGeo, matPiston);
            bolt.position.set(outboardX + sgn * 0.010, 0.022, bZ);
            bolt.rotation.z = -sgn * Math.PI * 0.5;
            armPivot.add(bolt);
        }

        if (L.isStandardOrHeavy) {
            const capPod = markNamedPart(makeMesh(`exo_capacitor_pod_${side}`, capPodGeo, matFrame));
            capPod.position.set(sgn * (L.rForearm + 0.015), -0.018, -L.forearmLen * 0.52);
            const capGlow = makeMesh(`exo_capacitor_glow_${side}`, capGlowGeo, matGlow);
            capGlow.position.set(sgn * (L.rForearm + 0.027), -0.018, -L.forearmLen * 0.52);
            armPivot.add(capPod, capGlow);
        } else {
            const sideLed = makeMesh(`exo_side_led_${side}`, ledStripGeo, matGlow);
            sideLed.position.set(sgn * (L.rForearm + 0.010), -0.014, -L.forearmLen * 0.54);
            armPivot.add(sideLed);
        }

        if (L.isHeavy) {
            const piston2X = sgn * (L.rForearm + 0.028);
            makeStrutBetween(`exo_servo_aux_${side}`, [piston2X, 0.006, -0.08], [piston2X, 0.005, -L.forearmLen * 0.76], L.rPiston * 0.78, matFrame, {
                parent: armPivot, embed: 0.008, radialSeg: 8
            });
            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.036, 0.026, 0.005, 1, 2.3));
            const midClamp = makeMesh(`exo_servo_clamp_${side}`, clampGeo, matArmor);
            midClamp.position.set(outboardX + sgn * 0.004, 0.013, -L.forearmLen * 0.48);
            armPivot.add(midClamp);
            clampGeo.dispose();

            const flareGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rForearm * 2.50, 0.028, 0.064, 0.008, 2, 2.4));
            const rearFlare = makeMesh(`exo_rear_flare_${side}`, flareGeo, matArmor);
            rearFlare.position.set(0, 0.038, -0.068);
            armPivot.add(rearFlare);
            flareGeo.dispose();
        }

        const hand = buildArticulatedHand(side, armPivot, { glove: matGlove, armor: matArmor, pad: matPad }, {
            pose: handPose, handScale: L.handScale, chibiThickScale: 1.25, origin: [0, 0, -L.forearmLen]
        });
        const gripRot = handPose === 'melee_fist' ? hand.gripMeleeRot : hand.gripFirearmRot;
        addSocket(`hand_${side}`, hand.wristPivot, hand.gripLocalPos, gripRot, {
            accepts: ['weapon_ranged', 'weapon_melee', 'tool']
        });

        if (side === 'l') {
            if (hasWristHud) {
                const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', armPivot, [0.008, L.rForearm + 0.034, -L.forearmLen * 0.54], {
                    role: 'wrist_hud', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 20] }
                }));

                const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.024, 0.034, 0.005, 1, 2.3));
                const hudMount = makeMesh('exo_wrist_hud_mount', mountGeo, matFrame);
                hudMount.position.set(0, -0.024, -0.002);
                hudGroup.add(hudMount);
                mountGeo.dispose();

                const hudHousingGeo = makeRecessedPanel(0.094, 0.060, 0.022, 0.008, 0.010, 0.004);
                const hudHousing = markNamedPart(makeMesh('exo_wrist_hud_housing', hudHousingGeo, matFrame));
                hudHousing.rotation.set(-0.34, 0.26, 0);
                hudHousing.userData.aoOccluder = false;
                hudGroup.add(hudHousing);
                hudHousingGeo.dispose();

                const statusPipGeo = makeRoundedBox(0.012, 0.008, 0.008, 0.002, 1, 2.2);
                const statusPip = makeMesh('exo_hud_status_led', statusPipGeo, matGlow);
                statusPip.position.set(0.032, 0.024, 0.008);
                hudHousing.add(statusPip);
                statusPipGeo.dispose();

                const matHudScreen = makeCanvasDecal('mat_exo_hud_screen', (ctx2d, w, h) => {
                    ctx2d.fillStyle = '#0B121C';
                    ctx2d.fillRect(0, 0, w, h);
                    ctx2d.strokeStyle = glowHex;
                    ctx2d.lineWidth = 7;
                    ctx2d.strokeRect(14, 14, w - 28, h - 28);

                    ctx2d.fillStyle = glowHex;
                    ctx2d.font = 'bold 28px monospace';
                    ctx2d.fillText('EXO-07 SYNC', 34, 54, 240);

                    ctx2d.fillStyle = '#1E2D3D';
                    ctx2d.fillRect(34, 74, 210, 24);
                    ctx2d.fillStyle = glowHex;
                    ctx2d.fillRect(34, 74, 174, 24);

                    ctx2d.fillStyle = '#1E2D3D';
                    ctx2d.fillRect(34, 114, 210, 20);
                    ctx2d.fillStyle = '#FF9E2C';
                    ctx2d.fillRect(34, 114, 142, 20);

                    ctx2d.strokeStyle = glowHex;
                    ctx2d.lineWidth = 5;
                    ctx2d.beginPath();
                    ctx2d.moveTo(34, 198);
                    ctx2d.lineTo(78, 198);
                    ctx2d.lineTo(96, 162);
                    ctx2d.lineTo(118, 216);
                    ctx2d.lineTo(140, 178);
                    ctx2d.lineTo(164, 198);
                    ctx2d.lineTo(244, 198);
                    ctx2d.stroke();

                    ctx2d.beginPath();
                    ctx2d.arc(w - 112, h * 0.52, 66, 0, Math.PI * 1.65);
                    ctx2d.lineWidth = 10;
                    ctx2d.stroke();
                    ctx2d.font = 'bold 34px monospace';
                    ctx2d.fillStyle = '#EEF5FB';
                    ctx2d.fillText('94%', w - 146, h * 0.56, 86);
                }, {
                    width: 512, height: 256, transparent: false, roughness: 0.12, metalness: 0.08,
                    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
                    nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
                });

                mountSurfaceDecal('exo_wrist_hud_screen', hudHousing, matHudScreen, [0.074, 0.042], {
                    face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: hudGroup
                });
                hudHost = hudGroup;
            } else {
                const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.018, 0.124, 0.005, 1, 2.35));
                const dorsalSpineL = makeMesh('exo_dorsal_spine_l', spineGeo, matFrame);
                dorsalSpineL.position.set(0, L.rForearm + 0.012, -L.forearmLen * 0.54);
                armPivot.add(dorsalSpineL);
                spineGeo.dispose();
            }
        } else {
            const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.016, 0.118, 0.004, 1, 2.3));
            const dorsalRailR = markNamedPart(makeMesh('exo_dorsal_rail_r', railGeo, matFrame));
            dorsalRailR.position.set(0.016, L.rForearm + 0.010, -L.forearmLen * 0.62);
            armPivot.add(dorsalRailR);
            railGeo.dispose();

            const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.028, 0.056, 0.007, 2, 2.4));
            const laserPod = markNamedPart(makeMesh('exo_laser_pod_r', podGeo, matFrame));
            laserPod.position.set(0.018, L.rForearm + 0.024, -L.forearmLen * 0.72);
            armPivot.add(laserPod);
            podGeo.dispose();

            const lensGeo = makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens * 0.85, 0.010], [0, 0.010]], 12);
            lensGeo.rotateX(-Math.PI * 0.5);
            const laserLens = makeMesh('exo_laser_lens_r', lensGeo, matGlass);
            laserLens.position.set(0.018, L.rForearm + 0.024, -L.forearmLen * 0.72 - 0.026);
            armPivot.add(laserLens);
            lensGeo.dispose();

            const emitterGeo = makeRoundedBox(0.008, 0.008, 0.010, 0.002, 1, 2.2);
            const laserCore = makeMesh('exo_laser_emitter_r', emitterGeo, matGlow);
            laserCore.position.set(0.018, L.rForearm + 0.024, -L.forearmLen * 0.72 - 0.024);
            armPivot.add(laserCore);
            emitterGeo.dispose();

            if (L.isHeavy) {
                const ventPivot = markNamedPart(mountPivotAtLocal('vent_r_pivot', armPivot, [-0.014, L.rForearm + 0.012, -0.095], {
                    role: 'heat_vent', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
                }));
                const ventShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.016, 0.054, 0.005, 1, 2.35));
                const ventShroud = makeMesh('exo_vent_shroud_r', ventShroudGeo, matArmor);
                ventShroud.position.set(0, 0.008, -0.020);
                const ventGlowGeo = makeRoundedBox(0.026, 0.006, 0.032, 0.002, 1, 2.2);
                const ventCore = makeMesh('exo_vent_core_r', ventGlowGeo, matGlow);
                ventCore.position.set(0, 0.002, -0.020);
                ventPivot.add(ventShroud, ventCore);
                ventShroudGeo.dispose();
                ventGlowGeo.dispose();
            }

            if (L.isStandardOrHeavy) {
                const matStencil = makeCanvasDecal('mat_exo_stencil_r', (ctx2d, w, h) => {
                    ctx2d.clearRect(0, 0, w, h);
                    ctx2d.fillStyle = '#181E27';
                    ctx2d.fillRect(10, 18, w - 20, h - 36);
                    ctx2d.strokeStyle = glowHex;
                    ctx2d.lineWidth = 6;
                    ctx2d.strokeRect(14, 22, w - 28, h - 44);
                    ctx2d.fillStyle = '#EEF5FB';
                    ctx2d.font = 'bold 42px monospace';
                    ctx2d.fillText('UNIT-07', 34, 114, 440);
                    ctx2d.fillStyle = glowHex;
                    ctx2d.font = 'bold 28px monospace';
                    ctx2d.fillText('EXO MK-IV', 34, 174, 440);
                }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });
                mountSurfaceDecal('exo_stencil_plate_r', vambrace, matStencil, [0.056, 0.028], {
                    face: '+y', surfaceOffset: 0.0045, offsetUV: [-0.016, -0.022], parent: armPivot
                });
            }
        }

        addAutoCollider(armPivot, { name: `col_arm_${side}`, type: 'box', parentNode: armPivot, layer: 'cockpit' });
    }

    sleeveGeo.dispose();
    rearCapGeo.dispose();
    cuffCollarGeo.dispose();
    wristCollarGeo.dispose();
    vambraceGeo.dispose();
    underGuardGeo.dispose();
    knuckleGuardGeo.dispose();
    inboardVentGeo.dispose();
    trunnionGeo.dispose();
    boltGeo.dispose();
    ledStripGeo.dispose();
    capPodGeo.dispose();
    capGlowGeo.dispose();
    stripeGeo.dispose();

    const hudAnchorPos = hasWristHud ? [0, 0.045, 0] : [-L.halfSpread, L.armY + 0.085, L.armZ - 0.16];
    addSocket('hud_anchor', hudHost, hudAnchorPos, [0, 0, 0], { accepts: ['vfx_status'] });
    if (rightArmPivot) {
        addSocket('vfx_emitter', rightArmPivot, [0.018, L.rForearm + 0.024, -L.forearmLen * 0.72 - 0.032], [0, Math.PI, 0], {
            accepts: ['vfx_muzzle']
        });
    }
    addAutoCollider(animGroup, { name: 'col_fps_rig', type: 'box', parentNode: animGroup, layer: 'cockpit' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}