// Asset: restraint_chair_leather | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'restraint_chair_leather',
    name: 'Leather Restraint Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'reclining_backrest', 'openable_drawer', 'restraint_straps'],
    sceneTags: ['chair', 'restraint', 'leather', 'clinical', 'hospital', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_iron', options: ['oxblood_iron', 'saddle_brass', 'asylum_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.72, step: 0.04 },
        restraintMode: { type: 'select', group: 'structure', default: 'full_clinical', options: ['wrist_only', 'full_clinical', 'heavy_bolted'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Oxblood Clinical Chair', values: { colorway: 'oxblood_iron', accentColor: '', seatWidth: 0.62, restraintMode: 'full_clinical', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wrist Chair', values: { colorway: 'saddle_brass', accentColor: '', seatWidth: 0.54, restraintMode: 'wrist_only', openAmount: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Heavy Bolted Reclined', values: { colorway: 'oxblood_iron', accentColor: '', seatWidth: 0.72, restraintMode: 'heavy_bolted', openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Ward Slate', values: { colorway: 'asylum_slate', accentColor: '#FF9E2C', seatWidth: 0.62, restraintMode: 'heavy_bolted', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddle Lounge Rig', values: { colorway: 'saddle_brass', accentColor: '#00E5FF', seatWidth: 0.66, restraintMode: 'wrist_only', openAmount: 0.2, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['vintage_medical_cart', 'asylum_instrument_cabinet', 'clinical_examination_lamp', 'leather_strapped_gurney'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_iron', 'saddle_brass', 'asylum_slate'], 'oxblood_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.54, 0.72, 0.62);
    const restraintMode = pick(options.restraintMode, ['wrist_only', 'full_clinical', 'heavy_bolted'], 'full_clinical');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, restraintMode, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxblood_iron: { leather: '#6B2428', strap: '#4A2B1D', wood: '#5C3A21', iron: '#353C46', brass: '#D4A24C', glow: '#FF9E2C' },
        saddle_brass: { leather: '#8C4E27', strap: '#54311A', wood: '#704626', iron: '#3D444E', brass: '#DEB054', glow: '#FFF0A0' },
        asylum_slate: { leather: '#3B4450', strap: '#2A2F38', wood: '#4A433E', iron: '#282E36', brass: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasFullRig = restraintMode !== 'wrist_only';
    const isHeavyBolted = restraintMode === 'heavy_bolted';

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.56 * S,
        seatH: 0.095 * S,
        apronBotY: 0.305 * S,
        apronTopY: 0.405 * S,
        seatTopY: 0.485 * S,
        legH: 0.395 * S,
        armH: 0.695 * S,
        armW: 0.105 * S,
        armD: 0.54 * S,
        backW: seatWidth * 0.96 * S,
        backH: (hasFullRig ? 0.62 : 0.52) * S,
        backThick: 0.085 * S,
        headW: seatWidth * 0.58 * S,
        headH: 0.21 * S,
        headD: 0.095 * S,
        footW: seatWidth * 0.84 * S,
        footH: 0.24 * S,
        drawerW: seatWidth * 0.66 * S,
        drawerH: 0.085 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.24 * S,
        rLegBot: 0.022 * S,
        rLegTop: 0.032 * S,
        rStrap: 0.024 * S,
        rHinge: 0.022 * S,
        rButton: 0.014 * S,
        rBolt: 0.011 * S,
        rPost: 0.012 * S,
        rLamp: 0.018 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35),
        hasFullRig,
        isHeavyBolted
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matStrap = makeMat('mat_chair_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2DFB6';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD-04 // CHAIR', w * 0.5, h * 0.38, w - 56);
        ctx.font = 'bold 28px monospace';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('CLINICAL RESTRAINT RIG', w * 0.5, h * 0.70, w - 56);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_strap) matByName.mat_chair_strap.color.set(p.strap);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // 1. Base Frame, Turned Legs, Stretchers & Heavy Floor Flanges
    const halfLegX = L.seatW * 0.46;
    const halfLegZ = L.seatD * 0.44;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.05 * S],
        [L.rLegTop * 0.85, 0.16 * S], [L.rLegTop, L.legH], [0, L.legH]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.12, 0], [L.rLegBot * 1.24, 0.055 * S], [0, 0.055 * S]
    ], 10);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
    const rivetGeo = new THREE.SphereGeometry(L.rBolt * 0.72, 8, 6);
    const buttonGeo = new THREE.SphereGeometry(L.rButton, 8, 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * halfLegX;
            const lz = sz * halfLegZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matIron);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);

            if (L.isHeavyBolted) {
                const flange = makeMesh(`chair_floor_flange_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.022 * S, 0.105 * S, 0.008 * S, 2, 2.5)), matIron);
                flange.position.set(lx, 0.011 * S, lz);
                animGroup.add(flange);
                for (const bx of [-1, 1]) {
                    for (const bz of [-1, 1]) {
                        const bolt = makeMesh(`chair_floor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? '1' : '2'}`, boltGeo, matBrass);
                        bolt.position.set(lx + bx * 0.034 * S, 0.024 * S, lz + bz * 0.034 * S);
                        animGroup.add(bolt);
                    }
                }
            }
        }
        makeStrutBetween(
            `chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * halfLegX, 0.155 * S, -halfLegZ],
            [sx * halfLegX, 0.155 * S, halfLegZ],
            0.018 * S, matIron, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween('chair_stretcher_rear', [-halfLegX, 0.155 * S, -halfLegZ], [halfLegX, 0.155 * S, -halfLegZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('chair_stretcher_mid', [-halfLegX, 0.175 * S, 0], [halfLegX, 0.175 * S, 0], 0.015 * S, matIron, { parent: animGroup, embed: 0.016 * S });

    // Under-Seat Box Apron Frame (embeds all 4 leg tops cleanly)
    const apronY = (L.apronBotY + L.apronTopY) * 0.5;
    const apronH = L.apronTopY - L.apronBotY;
    const apronRear = markNamedPart(makeMesh('chair_apron_rear', makeRecessedPanel(L.seatW * 0.94, apronH, 0.042 * S, 0.022 * S, 0.016 * S, 0.006 * S), matWood));
    apronRear.rotation.y = Math.PI;
    apronRear.position.set(0, apronY, -halfLegZ);
    animGroup.add(apronRear);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.046 * S, apronH, L.seatD * 0.92, 0.009 * S, 2, 2.5), matWood);
        sideApron.position.set(sx * halfLegX, apronY, 0);
        const cornerPlate = makeMesh(`chair_apron_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, apronH * 0.78, 0.068 * S, 0.006 * S, 1, 2.5)), matIron);
        cornerPlate.position.set(sx * (halfLegX + 0.006 * S), apronY, halfLegZ - 0.01 * S);
        animGroup.add(sideApron, cornerPlate);
    }

    const seatSubBase = makeMesh('chair_seat_deck', makeRoundedBox(L.seatW * 0.98, 0.034 * S, L.seatD * 0.96, 0.010 * S, 2, 2.5), matWood);
    seatSubBase.position.set(0, L.apronTopY + 0.006 * S, 0);
    animGroup.add(seatSubBase);

    // 2. Under-Seat Sliding Instrument / Strap Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, apronY - 0.004 * S, halfLegZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('chair_tray_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('chair_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.028 * S);
    const spareRoll = makeMesh('chair_tray_spare_strap', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.048 * S], [0, 0.048 * S]], 10), matStrap);
    spareRoll.rotation.z = Math.PI * 0.5;
    spareRoll.position.set(-0.04 * S, 0.004 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, drawerPull, spareRoll);

    // 3. Plump Tufted Leather Seat Cushion & Optional Waist Restraint Belt
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.038 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, L.seatTopY - L.seatH * 0.5, 0.008 * S);
    animGroup.add(seatCushion);

    for (const bx of [-0.15, 0, 0.15]) {
        for (const bz of [-0.11, 0.09]) {
            const tuft = makeMesh(`seat_tuft_${bx}_${bz}`, buttonGeo, matStrap);
            tuft.scale.set(1.0, 0.42, 1.0);
            tuft.position.set(bx * S, L.seatTopY - 0.002 * S, bz * S);
            animGroup.add(tuft);
        }
    }

    if (L.isHeavyBolted) {
        const waistPts = [
            [-L.seatW * 0.48, L.seatTopY - 0.03 * S, -0.02 * S],
            [-L.seatW * 0.36, L.seatTopY + 0.048 * S, 0.03 * S],
            [0, L.seatTopY + 0.068 * S, 0.06 * S],
            [L.seatW * 0.36, L.seatTopY + 0.048 * S, 0.03 * S],
            [L.seatW * 0.48, L.seatTopY - 0.03 * S, -0.02 * S]
        ];
        const waistStrap = markNamedPart(makeMesh('chair_waist_strap', makeTaperedTube(waistPts, L.rStrap * 1.15, 16, 8, { profile: 'strap', aspect: 0.30, normalHint: [0, 1, 0] }), matStrap));
        const waistBuckle = makeMesh('chair_waist_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.5)), matBrass);
        waistBuckle.position.set(0, L.seatTopY + 0.072 * S, 0.062 * S);
        animGroup.add(waistStrap, waistBuckle);
    }

    // 4. Sculpted Armrests, Leather Arm Pads & Wrist Restraint Cuffs
    const armX = L.seatW * 0.5 + L.armW * 0.36;
    const armDeckY = L.armH - 0.028 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * armX;
        makeStrutBetween(`arm_post_front_${tag}`, [sx * halfLegX, L.apronTopY - 0.02 * S, halfLegZ - 0.02 * S], [ax, armDeckY, halfLegZ - 0.02 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`arm_post_rear_${tag}`, [sx * halfLegX, L.apronTopY - 0.02 * S, -halfLegZ + 0.02 * S], [ax, armDeckY, -halfLegZ + 0.02 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`arm_brace_diag_${tag}`, [sx * halfLegX, L.apronTopY + 0.01 * S, 0], [ax, armDeckY - 0.02 * S, halfLegZ * 0.5], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const armDeck = markNamedPart(makeMesh(`chair_arm_deck_${tag}`, makeRoundedBox(L.armW, 0.032 * S, L.armD, 0.010 * S, 2, 2.5), matWood));
        armDeck.position.set(ax, armDeckY, 0.01 * S);
        const armPad = makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(L.armW * 0.88, 0.038 * S, L.armD * 0.90, 0.016 * S, 2, 2.25), matLeather);
        armPad.position.set(ax, armDeckY + 0.028 * S, 0.01 * S);
        animGroup.add(armDeck, armPad);

        // Wrist Restraint Leather Cuff + Brass Buckle + Anchor Plates
        const cuffZ = 0.13 * S;
        const cuffBaseY = armDeckY + 0.044 * S;
        const cuffPts = [
            [ax - L.armW * 0.42, cuffBaseY - 0.018 * S, cuffZ],
            [ax - L.armW * 0.34, cuffBaseY + 0.048 * S, cuffZ],
            [ax, cuffBaseY + 0.068 * S, cuffZ],
            [ax + L.armW * 0.34, cuffBaseY + 0.048 * S, cuffZ],
            [ax + L.armW * 0.42, cuffBaseY - 0.018 * S, cuffZ]
        ];
        const wristCuff = markNamedPart(makeMesh(`wrist_restraint_cuff_${tag}`, makeTaperedTube(cuffPts, L.rStrap, 14, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0] }), matStrap));
        const wristBuckle = makeMesh(`wrist_buckle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.046 * S, 0.005 * S, 1, 2.6)), matBrass);
        wristBuckle.position.set(ax + sx * 0.022 * S, cuffBaseY + 0.064 * S, cuffZ);
        wristBuckle.rotation.z = -sx * 0.32;
        const anchorPlate = makeMesh(`wrist_anchor_${tag}`, makeRoundedBox(0.022 * S, 0.034 * S, 0.052 * S, 0.005 * S, 1, 2.5), matIron);
        anchorPlate.position.set(ax + sx * (L.armW * 0.46), armDeckY + 0.008 * S, cuffZ);
        const anchorRivet = makeMesh(`wrist_rivet_${tag}`, rivetGeo, matBrass);
        anchorRivet.position.set(ax + sx * (L.armW * 0.56), armDeckY + 0.008 * S, cuffZ);
        animGroup.add(wristCuff, wristBuckle, anchorPlate, anchorRivet);
    }

    // 5. Right-Side Recline Locking Lever & Ratchet Quadrant (hinge_mechanism)
    const leverX = -(halfLegX + 0.042 * S);
    const quadrantPts = [[0, 0], [0.095 * S, 0], [0.088 * S, 0.055 * S], [0.052 * S, 0.085 * S], [0, 0.092 * S]];
    const ratchetPlate = makeMesh('recline_ratchet_plate', makeBeveledExtrude(quadrantPts, 0.014 * S, 0.003 * S, { axis: 'x' }), matIron);
    ratchetPlate.position.set(leverX + 0.012 * S, apronY - 0.01 * S, -0.04 * S);
    animGroup.add(ratchetPlate);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, apronY, -0.02 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.52, 0, 0] });
    makeStrutBetween('recline_lever_rod', [0, 0, 0], [-0.018 * S, 0.04 * S, 0.16 * S], 0.009 * S, matIron, { parent: leverOff, embed: 0.008 * S });
    const leverKnobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.008 * S], [0.022 * S, 0.026 * S], [0.016 * S, 0.042 * S], [0, 0.045 * S]], 10);
    const leverKnob = makeMesh('recline_lever_knob', leverKnobGeo, matBrass);
    leverKnob.rotation.x = Math.PI * 0.42;
    leverKnob.position.set(-0.018 * S, 0.04 * S, 0.155 * S);
    leverOff.add(leverKnob);
    leverKnobGeo.dispose();

    // 6. Articulated Reclining Backrest, Chest Straps, Rear Plaque & Optional Headrest
    const backHingeY = L.seatTopY - 0.03 * S;
    const backHingeZ = -halfLegZ;
    const hingeGeo = makeLatheProfile([[0, -0.028 * S], [L.rHinge, -0.028 * S], [L.rHinge, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(`backrest_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matIron);
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sx * (halfLegX + 0.012 * S), backHingeY, backHingeZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, backHingeY, backHingeZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 0] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-openAmount * 0.42, 0, 0] });

    const backFrame = markNamedPart(makeMesh('chair_backrest_frame', makeRecessedPanel(L.backW, L.backH, 0.048 * S, 0.044 * S, 0.022 * S, 0.008 * S), matWood));
    backFrame.rotation.y = Math.PI;
    backFrame.position.set(0, L.backH * 0.5, -0.016 * S);
    const backCushion = markNamedPart(makeMesh('chair_backrest_cushion', makeRoundedBox(L.backW * 0.90, L.backH * 0.90, L.backThick, 0.034 * S, 3, 2.2), matLeather));
    backCushion.position.set(0, L.backH * 0.52, 0.032 * S);
    backrestOff.add(backFrame, backCushion);

    for (const bx of [-0.14, 0, 0.14]) {
        for (const by of [0.24, 0.44]) {
            const tuft = makeMesh(`back_tuft_${bx}_${by}`, buttonGeo, matStrap);
            tuft.scale.set(1.0, 1.0, 0.42);
            tuft.position.set(bx * S, by * S, 0.032 * S + L.backThick * 0.48);
            backrestOff.add(tuft);
        }
    }

    // Twin Upper Chest / Shoulder Restraint Straps on Backrest
    const chestY = L.backH * 0.64;
    const chestPts = [
        [-L.backW * 0.47, chestY, -0.01 * S],
        [-L.backW * 0.34, chestY, 0.032 * S + L.backThick * 0.58],
        [0, chestY, 0.032 * S + L.backThick * 0.68],
        [L.backW * 0.34, chestY, 0.032 * S + L.backThick * 0.58],
        [L.backW * 0.47, chestY, -0.01 * S]
    ];
    const chestStrap = markNamedPart(makeMesh('chest_restraint_strap', makeTaperedTube(chestPts, L.rStrap * 1.1, 16, 8, { profile: 'strap', aspect: 0.30, normalHint: [0, 0, 1] }), matStrap));
    const chestBuckle = makeMesh('chest_strap_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass);
    chestBuckle.position.set(0, chestY, 0.032 * S + L.backThick * 0.72);
    backrestOff.add(chestStrap, chestBuckle);

    // Rear Backrest Detail (BACK 3/4 polish): Iron Straps, Serial Plaque & Optional Spine/Lamp
    for (const ry of [0.18, 0.82]) {
        const rearBand = makeMesh(`back_rear_band_${ry}`, bakeConvexEdgeHighlight(makeRoundedBox(L.backW * 0.94, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matIron);
        rearBand.position.set(0, L.backH * ry, -0.044 * S);
        backrestOff.add(rearBand);
        for (const rx of [-0.38, 0.38]) {
            const rv = makeMesh(`back_rear_rivet_${ry}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rv.position.set(L.backW * rx, L.backH * ry, -0.052 * S);
            backrestOff.add(rv);
        }
    }

    const plaqueBase = makeMesh('chair_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.092 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueBase, backFrame, '-z', -0.002 * S, [0, L.backH * 0.02, 0], backrestOff);
    mountSurfaceDecal('chair_rear_plaque_face', plaqueBase, matPlaqueDecal, [0.22 * S, 0.078 * S], { face: '-z', surfaceOffset: 0.003 * S, parent: backrestOff });

    if (L.isHeavyBolted) {
        const spineBar = makeMesh('back_rear_spine_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.backH * 0.88, 0.028 * S, 0.007 * S, 2, 2.5)), matIron);
        spineBar.position.set(0, L.backH * 0.48, -0.058 * S);
        const lockWheel = makeMesh('back_lock_handwheel', new THREE.TorusGeometry(0.058 * S, 0.010 * S, 8, 16), matBrass);
        lockWheel.position.set(0, L.backH * 0.24, -0.088 * S);
        makeStrutBetween('back_lock_stem', [0, L.backH * 0.24, -0.055 * S], [0, L.backH * 0.24, -0.088 * S], 0.011 * S, matIron, { parent: backrestOff, embed: 0.006 * S });
        const lampHousing = makeMesh('back_status_lamp_housing', makeRoundedBox(0.058 * S, 0.058 * S, 0.044 * S, 0.010 * S, 2, 2.5), matIron);
        lampHousing.position.set(L.backW * 0.34, L.backH * 0.88, -0.052 * S);
        const lampBulb = makeMesh('back_status_lamp_bulb', new THREE.SphereGeometry(L.rLamp, 8, 6), matGlow, false);
        lampBulb.position.set(L.backW * 0.34, L.backH * 0.88, -0.072 * S);
        backrestOff.add(spineBar, lockWheel, lampHousing, lampBulb);
    }

    // Optional Padded Leather Headrest & Forehead Strap (full_clinical & heavy_bolted)
    let topStackY = L.backH;
    if (L.hasFullRig) {
        const postX = L.headW * 0.28;
        const headCenterY = L.backH + 0.145 * S;
        topStackY = headCenterY + L.headH * 0.5;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`headrest_post_${tag}`, [sx * postX, L.backH - 0.03 * S, 0], [sx * postX, headCenterY, 0.01 * S], L.rPost, matIron, { parent: backrestOff, embed: 0.015 * S });
            const collar = makeMesh(`headrest_collar_${tag}`, makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 10), matBrass);
            collar.position.set(sx * postX, L.backH - 0.004 * S, 0);
            backrestOff.add(collar);
        }
        const headBack = makeMesh('chair_headrest_backing', makeRoundedBox(L.headW * 0.96, L.headH * 0.92, 0.028 * S, 0.010 * S, 2, 2.5), matWood);
        headBack.position.set(0, headCenterY, -0.006 * S);
        const headPillow = markNamedPart(makeMesh('chair_headrest_pillow', makeRoundedBox(L.headW, L.headH, L.headD, 0.032 * S, 3, 2.2), matLeather));
        headPillow.position.set(0, headCenterY, 0.038 * S);
        const browPts = [
            [-L.headW * 0.48, headCenterY + 0.01 * S, 0.01 * S],
            [-L.headW * 0.34, headCenterY + 0.01 * S, 0.038 * S + L.headD * 0.56],
            [0, headCenterY + 0.01 * S, 0.038 * S + L.headD * 0.66],
            [L.headW * 0.34, headCenterY + 0.01 * S, 0.038 * S + L.headD * 0.56],
            [L.headW * 0.48, headCenterY + 0.01 * S, 0.01 * S]
        ];
        const browStrap = markNamedPart(makeMesh('head_restraint_strap', makeTaperedTube(browPts, L.rStrap * 0.92, 14, 8, { profile: 'strap', aspect: 0.30, normalHint: [0, 0, 1] }), matStrap));
        const browBuckle = makeMesh('head_strap_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
        browBuckle.position.set(L.headW * 0.26, headCenterY + 0.01 * S, 0.038 * S + L.headD * 0.60);
        browBuckle.rotation.y = 0.25;
        backrestOff.add(headBack, headPillow, browStrap, browBuckle);
    }

    // 7. Articulated Footrest & Twin Leather Ankle Restraints (full_clinical & heavy_bolted)
    if (L.hasFullRig) {
        const footPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, L.apronTopY - 0.025 * S, L.seatD * 0.48], {
            role: 'footrest_lift', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
        }));
        const footOff = makeOffsetGroup(footPivot, 'footrest_lift_offset', { rot: [-openAmount * 0.58, 0, 0] });

        for (const sx of [-1, 1]) {
            makeStrutBetween(`footrest_bar_${sx > 0 ? 'l' : 'r'}`, [sx * L.footW * 0.42, 0.01 * S, -0.02 * S], [sx * L.footW * 0.42, -L.footH, 0.025 * S], 0.015 * S, matIron, { parent: footOff, embed: 0.014 * S });
        }
        const footBoard = markNamedPart(makeMesh('chair_footrest_board', makeRoundedBox(L.footW, L.footH * 0.78, 0.034 * S, 0.010 * S, 2, 2.5), matWood));
        footBoard.position.set(0, -L.footH * 0.52, 0.022 * S);
        const footPad = makeMesh('chair_footrest_pad', makeRoundedBox(L.footW * 0.90, L.footH * 0.68, 0.044 * S, 0.018 * S, 2, 2.25), matLeather);
        footPad.position.set(0, -L.footH * 0.52, 0.048 * S);
        const footStirrup = makeMesh('chair_footrest_stirrup', bakeConvexEdgeHighlight(makeRoundedBox(L.footW * 0.96, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.5)), matIron);
        footStirrup.position.set(0, -L.footH + 0.01 * S, 0.062 * S);
        footOff.add(footBoard, footPad, footStirrup);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cx = sx * L.footW * 0.26;
            const cy = -L.footH * 0.56;
            const anklePts = [
                [cx - 0.068 * S, cy, 0.046 * S],
                [cx - 0.052 * S, cy, 0.115 * S],
                [cx, cy, 0.132 * S],
                [cx + 0.052 * S, cy, 0.115 * S],
                [cx + 0.068 * S, cy, 0.046 * S]
            ];
            const ankleCuff = markNamedPart(makeMesh(`ankle_restraint_cuff_${tag}`, makeTaperedTube(anklePts, L.rStrap * 0.95, 14, 8, { profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1] }), matStrap));
            const ankleBuckle = makeMesh(`ankle_buckle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
            ankleBuckle.position.set(cx, cy, 0.136 * S);
            footOff.add(ankleCuff, ankleBuckle);
        }
    }

    legGeo.dispose();
    ferruleGeo.dispose();
    boltGeo.dispose();
    rivetGeo.dispose();
    buttonGeo.dispose();

    // 8. Standard Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, topStackY + 0.01 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([seatCushion, seatSubBase, apronRear], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}