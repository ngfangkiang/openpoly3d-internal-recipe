// Asset: kevlar_combat_gloves | Pack: fps_hands_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'kevlar_combat_gloves',
    name: 'Kevlar Combat Gloves',
    pack: 'fps_hands_pack',
    archetype: 'fps_cockpit',
    rigClass: 'fps_rig',
    pivot: 'camera-origin',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '-Z', upAxis: '+Y' },
    affordances: ['first_person_hands', 'equippable_sockets', 'wrist_hud'],
    sceneTags: ['fps', 'hands', 'gloves', 'kevlar', 'tactical', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 155, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'night_ops_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpread: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        armorPlating: { type: 'select', group: 'structure', default: 'full_kevlar', options: ['full_kevlar', 'knuckle_guard', 'light_recon'] },
        hasWristChrono: { type: 'boolean', group: 'structure', default: true },
        handPose: { type: 'select', group: 'state', default: 'pistol_grip', options: ['pistol_grip', 'rifle_c_clamp', 'melee_fist', 'relaxed', 'open_inspect'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ranger Full Kevlar', values: { colorway: 'ranger_olive', accentColor: '', armSpread: 0.36, armorPlating: 'full_kevlar', hasWristChrono: true, handPose: 'pistol_grip', nightMode: false } },
        compact_min: { label: 'Recon CQB Fist', values: { colorway: 'night_ops_black', accentColor: '', armSpread: 0.30, armorPlating: 'light_recon', hasWristChrono: false, handPose: 'melee_fist', nightMode: false } },
        grand_max: { label: 'Desert Rifle Stance', values: { colorway: 'coyote_tan', accentColor: '', armSpread: 0.44, armorPlating: 'full_kevlar', hasWristChrono: true, handPose: 'rifle_c_clamp', nightMode: false } },
        night_or_state: { label: 'Night Ops GPS', values: { colorway: 'night_ops_black', accentColor: '#00E5FF', armSpread: 0.38, armorPlating: 'knuckle_guard', hasWristChrono: true, handPose: 'pistol_grip', nightMode: true } },
        alt_silhouette: { label: 'Coyote Open Inspect', values: { colorway: 'coyote_tan', accentColor: '#FF9E2C', armSpread: 0.34, armorPlating: 'knuckle_guard', hasWristChrono: false, handPose: 'open_inspect', nightMode: false } }
    },
    relatedAssets: ['tactical_carbine_rifle', 'combat_utility_knife', 'ballistic_helmet_nvg', 'tactical_chest_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, buildArticulatedHand,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'night_ops_black'], 'ranger_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpread = clamp(options.armSpread, 0.30, 0.44, 0.36);
    const armorPlating = pick(options.armorPlating, ['full_kevlar', 'knuckle_guard', 'light_recon'], 'full_kevlar');
    const hasWristChrono = options.hasWristChrono !== undefined ? Boolean(options.hasWristChrono) : true;
    const handPose = pick(options.handPose, ['pistol_grip', 'rifle_c_clamp', 'melee_fist', 'relaxed', 'open_inspect'], 'pistol_grip');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, armSpread, armorPlating, hasWristChrono, handPose, nightMode });

    const PALETTES = {
        ranger_olive: { kevlar: '#3F4B3B', palm: '#2B2F2A', shell: '#4E5650', strap: '#2A3327', buckle: '#3A414A', glow: '#3FB950' },
        coyote_tan: { kevlar: '#8E7352', palm: '#5A4632', shell: '#6F5A42', strap: '#4C3C2A', buckle: '#3A414A', glow: '#FF9E2C' },
        night_ops_black: { kevlar: '#23272F', palm: '#181B22', shell: '#3A414A', strap: '#1E222A', buckle: '#525964', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        halfSpread: armSpread * 0.5,
        armY: -0.24,
        armZ: -0.26,
        forearmLen: 0.30,
        rForearm: 0.052,
        rCuff: 0.056,
        rBolt: 0.0055,
        handScale: 1.05
    });

    const matKevlar = makeMat('mat_kevlar_weave', 'primary_surface', {
        color: pal.kevlar, roughness: 0.80, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matPalm = makeMat('mat_palm_grip', 'secondary_trim', {
        color: pal.palm, roughness: 0.72, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matShell = makeMat('mat_knuckle_shell', 'metal_hardware', {
        color: pal.shell, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matStrap = makeMat('mat_velcro_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBuckle = makeMat('mat_buckle_steel', 'metal_hardware', {
        color: pal.buckle, roughness: 0.30, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_tritium_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kevlar_weave) matByName.mat_kevlar_weave.color.set(p.kevlar);
        if (matByName.mat_palm_grip) matByName.mat_palm_grip.color.set(p.palm);
        if (matByName.mat_knuckle_shell) matByName.mat_knuckle_shell.color.set(p.shell);
        if (matByName.mat_velcro_strap) matByName.mat_velcro_strap.color.set(p.strap);
        if (matByName.mat_buckle_steel) matByName.mat_buckle_steel.color.set(p.buckle);
        if (matByName.mat_tritium_glow) {
            matByName.mat_tritium_glow.color.set(g);
            setDayEmissive(matByName.mat_tritium_glow, g, 0.30);
            setNightEmissive(matByName.mat_tritium_glow, g, 1.45);
        }
    });

    const sleeveGeo = makeLatheProfile([
        [0, 0], [L.rForearm * 1.12, 0], [L.rForearm * 1.04, L.forearmLen * 0.45],
        [L.rForearm * 0.88, L.forearmLen], [0, L.forearmLen]
    ], 14);
    sleeveGeo.rotateX(-Math.PI * 0.5);

    const rearCapGeo = makeLatheProfile([
        [0, 0], [L.rForearm * 1.16, 0], [L.rForearm * 1.16, 0.022], [0, 0.022]
    ], 12);
    rearCapGeo.rotateX(-Math.PI * 0.5);

    const cuffGeo = makeLatheProfile([
        [0, 0], [L.rCuff * 0.96, 0], [L.rCuff * 1.04, 0.022],
        [L.rCuff * 0.98, 0.088], [0, 0.088]
    ], 14);
    cuffGeo.rotateX(-Math.PI * 0.5);

    const strapGeo = makeLatheProfile([
        [0, 0], [L.rCuff * 1.13, 0], [L.rCuff * 1.13, 0.022], [0, 0.022]
    ], 14);
    strapGeo.rotateX(-Math.PI * 0.5);

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.026, 0.028, 0.004, 1, 2.4));
    const loopTabGeo = makeRoundedBox(0.022, 0.014, 0.026, 0.004, 1, 2.4);
    const dRingGeo = makeRoundedBox(0.020, 0.016, 0.008, 0.003, 1, 2.4);
    const forearmPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rForearm * 2.14, L.rForearm * 0.72, L.forearmLen * 0.40, 0.012, 2, 2.5));
    const boltGeo = makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012, 6));
    const knuckleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086, 0.018, 0.026, 0.006, 2, 2.4));
    const knuckleDomeGeo = makeRoundedBox(0.016, 0.012, 0.018, 0.005, 1, 2.4);
    const dorsalShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.014, 0.040, 0.005, 2, 2.5));
    const pipGeo = makeRoundedBox(0.008, 0.008, 0.014, 0.003, 1, 2.4);

    let hudHost = animGroup;
    for (const side of ['l', 'r']) {
        const sgn = side === 'r' ? 1 : -1;
        const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, animGroup, [sgn * L.halfSpread, L.armY, L.armZ], {
            role: 'fps_arm', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 28], y: [-15, 15], z: [-12, 12] }
        }));

        const sleeve = markNamedPart(makeMesh(`kevlar_sleeve_${side}`, sleeveGeo, matKevlar));
        const rearCap = makeMesh(`sleeve_rear_cap_${side}`, rearCapGeo, matPalm);
        rearCap.position.set(0, 0, 0.006);

        const cuff = markNamedPart(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matPalm));
        cuff.position.set(0, 0, -L.forearmLen * 0.68);

        const strapA = markNamedPart(makeMesh(`wrist_strap_a_${side}`, strapGeo, matStrap));
        strapA.position.set(0, 0, -L.forearmLen * 0.84);

        const buckle = makeMesh(`wrist_buckle_${side}`, buckleGeo, matBuckle);
        buckle.position.set(sgn * (L.rCuff * 1.12), 0, -L.forearmLen * 0.84 - 0.011);

        const loopTab = makeMesh(`cuff_loop_tab_${side}`, loopTabGeo, matStrap);
        loopTab.position.set(0, -(L.rCuff * 1.02), -L.forearmLen * 0.78);
        const dRing = makeMesh(`cuff_dring_${side}`, dRingGeo, matBuckle);
        dRing.position.set(0, -(L.rCuff * 1.12), -L.forearmLen * 0.78);

        armPivot.add(sleeve, rearCap, cuff, strapA, buckle, loopTab, dRing);

        if (armorPlating !== 'light_recon') {
            const strapB = makeMesh(`wrist_strap_b_${side}`, strapGeo, matStrap);
            strapB.position.set(0, 0, -L.forearmLen * 0.72);
            armPivot.add(strapB);
        }

        if (armorPlating === 'full_kevlar') {
            const forearmPlate = markNamedPart(makeMesh(`forearm_kevlar_plate_${side}`, forearmPlateGeo, matShell));
            forearmPlate.position.set(0, L.rForearm * 0.72, -L.forearmLen * 0.34);
            armPivot.add(forearmPlate);

            for (const [bIdx, bZ] of [-L.forearmLen * 0.22, -L.forearmLen * 0.46].entries()) {
                const bolt = makeMesh(`forearm_bolt_${bIdx + 1}_${side}`, boltGeo, matBuckle);
                bolt.position.set(sgn * (L.rForearm * 0.72), L.rForearm * 1.08, bZ);
                armPivot.add(bolt);
            }

            makeStrutBetween(
                `forearm_tendon_${side}`,
                [sgn * (L.rForearm + 0.012), 0.014, -0.05],
                [sgn * (L.rForearm + 0.012), 0.010, -L.forearmLen * 0.64],
                0.0065, matBuckle, { parent: armPivot, embed: 0.01 }
            );

            if (side === 'r') {
                const matPatch = makeCanvasDecal('mat_tactical_patch', (ctx2d, w, h) => {
                    ctx2d.fillStyle = '#252A24';
                    ctx2d.fillRect(0, 0, w, h);
                    ctx2d.strokeStyle = glowHex;
                    ctx2d.lineWidth = 10;
                    ctx2d.strokeRect(12, 12, w - 24, h - 24);
                    ctx2d.fillStyle = '#D4A24C';
                    ctx2d.font = 'bold 54px sans-serif';
                    ctx2d.textAlign = 'center';
                    ctx2d.textBaseline = 'middle';
                    ctx2d.fillText('K-04', w * 0.5, h * 0.42, w - 48);
                    ctx2d.fillStyle = glowHex;
                    ctx2d.fillRect(46, h * 0.68, w - 92, 16);
                }, { width: 256, height: 128, transparent: false, roughness: 0.82 });
                mountSurfaceDecal('forearm_morale_patch_r', forearmPlate, matPatch, [0.056, 0.028], {
                    face: '+y', surfaceOffset: 0.0045, parent: armPivot
                });
            }
        }

        const hand = buildArticulatedHand(side, armPivot, { glove: matKevlar, armor: matShell, pad: matPalm }, {
            pose: handPose, handScale: L.handScale, chibiThickScale: 1.25, origin: [0, 0, -L.forearmLen]
        });

        if (armorPlating !== 'light_recon') {
            const knuckleBar = markNamedPart(makeMesh(`knuckle_guard_${side}`, knuckleBarGeo, matShell));
            knuckleBar.position.set(0, 0.026, -0.072);
            hand.wristPivot.add(knuckleBar);

            for (const [kIdx, kX] of [-0.030, -0.010, 0.010, 0.030].entries()) {
                const dome = makeMesh(`knuckle_dome_${kIdx + 1}_${side}`, knuckleDomeGeo, matBuckle);
                dome.position.set(kX, 0.034, -0.072);
                hand.wristPivot.add(dome);
            }

            const tritPip = makeMesh(`knuckle_tritium_${side}`, pipGeo, matGlow);
            tritPip.position.set(sgn * 0.044, 0.027, -0.072);
            hand.wristPivot.add(tritPip);
        }

        if (armorPlating === 'full_kevlar') {
            const dorsalShield = markNamedPart(makeMesh(`dorsal_kevlar_pad_${side}`, dorsalShieldGeo, matShell));
            dorsalShield.position.set(0, 0.023, -0.032);
            hand.wristPivot.add(dorsalShield);
        }

        const gripRot = handPose === 'melee_fist' ? hand.gripMeleeRot : hand.gripFirearmRot;
        addSocket(`hand_${side}`, hand.wristPivot, hand.gripLocalPos, gripRot, {
            accepts: ['weapon_ranged', 'weapon_melee', 'tool']
        });

        if (side === 'l' && hasWristChrono) {
            const hudGroup = markNamedPart(mountPivotAtLocal('hud_group', armPivot, [0.004, L.rCuff + 0.022, -L.forearmLen * 0.78], {
                role: 'wrist_hud', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 20] }
            }));

            const mountBaseGeo = makeRoundedBox(0.056, 0.012, 0.036, 0.004, 1, 2.4);
            const mountBase = makeMesh('wrist_gps_mount', mountBaseGeo, matStrap);
            mountBase.position.set(0, -0.014, 0);
            mountBaseGeo.dispose();
            hudGroup.add(mountBase);

            const gpsHousing = markNamedPart(makeMesh(
                'wrist_gps_housing',
                makeRecessedPanel(0.076, 0.052, 0.020, 0.007, 0.009, 0.004),
                matShell
            ));
            gpsHousing.rotation.set(-0.34, 0.22, 0);
            gpsHousing.userData.aoOccluder = false;
            hudGroup.add(gpsHousing);

            const matGpsScreen = makeCanvasDecal('mat_wrist_gps_screen', (ctx2d, w, h) => {
                ctx2d.fillStyle = '#0B1218';
                ctx2d.fillRect(0, 0, w, h);
                ctx2d.strokeStyle = glowHex;
                ctx2d.lineWidth = 8;
                ctx2d.strokeRect(14, 14, w - 28, h - 28);
                ctx2d.fillStyle = glowHex;
                ctx2d.font = 'bold 58px monospace';
                ctx2d.textAlign = 'left';
                ctx2d.textBaseline = 'top';
                ctx2d.fillText('HDG 274', 36, 36, 260);
                ctx2d.font = 'bold 40px monospace';
                ctx2d.fillText('ALT 142M', 36, 118, 260);
                ctx2d.fillRect(36, 182, 210, 20);
                ctx2d.beginPath();
                ctx2d.arc(w - 102, h * 0.5, 58, 0, Math.PI * 1.65);
                ctx2d.stroke();
            }, {
                width: 512, height: 256, transparent: false,
                dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
                nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
            });
            mountSurfaceDecal('wrist_gps_screen', gpsHousing, matGpsScreen, [0.058, 0.034], {
                face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: hudGroup
            });
            hudHost = hudGroup;
        }
    }

    sleeveGeo.dispose(); rearCapGeo.dispose(); cuffGeo.dispose(); strapGeo.dispose();
    buckleGeo.dispose(); loopTabGeo.dispose(); dRingGeo.dispose();
    forearmPlateGeo.dispose(); boltGeo.dispose(); knuckleBarGeo.dispose();
    knuckleDomeGeo.dispose(); dorsalShieldGeo.dispose(); pipGeo.dispose();

    addSocket('hud_anchor', hudHost, [0, 0.036, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_kevlar_gloves', type: 'box', parentNode: animGroup, layer: 'cockpit' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}