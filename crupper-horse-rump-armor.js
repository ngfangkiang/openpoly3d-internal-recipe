// Asset: crupper_horse_rump_armor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Medieval articulated equine crupper (horse rump barding) with quilted gambeson liner,
// stepped steel lames, hinged tail guard, flank heraldic rondels, and braided tassel.

export const meta = {
    id: 'crupper_horse_rump_armor',
    name: 'Crupper Horse Rump Armor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_barding', 'hinged_tail_guard', 'articulated_lames'],
    sceneTags: ['crupper', 'barding', 'horse_armor', 'medieval', 'paladin', 'wearable', 'knight'],
    region: ['europe'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'gilded_paladin', 'obsidian_joust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Steel Crupper', values: { colorway: 'royal_steel', accentColor: '', fitClearance: 1.0, armorTier: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Crupper', values: { colorway: 'royal_steel', accentColor: '', fitClearance: 0.9, armorTier: 1, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tournament Barding', values: { colorway: 'gilded_paladin', accentColor: '', fitClearance: 1.1, armorTier: 3, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Guard', values: { colorway: 'obsidian_joust', accentColor: '#00E5FF', fitClearance: 1.0, armorTier: 3, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raised Guard Courser', values: { colorway: 'gilded_paladin', accentColor: '#FF9E2C', fitClearance: 1.05, armorTier: 1, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_armored_steed', 'chamfron_horse_head_armor', 'peytral_horse_chest_armor', 'medieval_jousting_saddle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        createCreatureTorsoSpec, makeConformedSaddlePad, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'gilded_paladin', 'obsidian_joust'], 'royal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const armorTier = clampInt(options.armorTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fitClearance, armorTier, openAmount, nightMode, scale: S });

    const PALETTES = {
        royal_steel: { steel: '#B8C4D0', brass: '#D4A24C', padding: '#2F5AA8', leather: '#5A3A22', gem: '#2F81F7', tassel: '#C93B4B' },
        gilded_paladin: { steel: '#D2D8E0', brass: '#E6B84C', padding: '#A82E3D', leather: '#6B4423', gem: '#FF9E2C', tassel: '#FFF6E5' },
        obsidian_joust: { steel: '#3A414A', brass: '#B6893E', padding: '#4C2848', leather: '#3B2820', gem: '#00E5FF', tassel: '#7E2B3D' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance, pauldronsTier: Math.min(3, Math.max(1, armorTier)), buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        fitClearance,
        armorTier,
        horseLen: 1.48 * S,
        halfL: 0.74 * S,
        chestRx: 0.30 * S * fitClearance,
        chestRy: 0.34 * S * fitClearance,
        zRear: -0.74 * S * 0.90,
        zFront: -0.74 * S * 0.08,
        zMid: -0.74 * S * 0.49,
        padClear: 0.002 * S,
        padThick: 0.015 * S,
        rearClear: 0.018 * S,
        rearThick: 0.015 * S,
        frontClear: 0.040 * S,
        frontThick: 0.015 * S,
        rRivet: 0.0085 * S,
        rRondel: 0.072 * S,
        collarRefW: (clr.collarHalfW || 0.24) * S
    });

    const matSteel = makeMat('mat_crupper_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_crupper_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matPadding = makeMat('mat_crupper_padding', 'cloth_accent', {
        color: pal.padding, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_crupper_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_crupper_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_crupper_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_crupper_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.padding, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_crupper_steel) matByName.mat_crupper_steel.color.set(p.steel);
        if (matByName.mat_crupper_brass) matByName.mat_crupper_brass.color.set(p.brass);
        if (matByName.mat_crupper_padding) matByName.mat_crupper_padding.color.set(p.padding);
        if (matByName.mat_crupper_leather) matByName.mat_crupper_leather.color.set(p.leather);
        if (matByName.mat_crupper_tassel) matByName.mat_crupper_tassel.color.set(p.tassel);
        if (matByName.mat_crupper_gem) {
            matByName.mat_crupper_gem.color.set(g);
            setDayEmissive(matByName.mat_crupper_gem, g, 0.22);
            setNightEmissive(matByName.mat_crupper_gem, g, 1.45);
        }
    });

    const torsoSpec = createCreatureTorsoSpec(L.horseLen, L.chestRx, L.chestRy, 0.88, 0.96, 0.04 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.10, muscleProfile: { haunchFlare: 0.14 }
    });
    const refTop = torsoSpec.evalSurfaceAt(L.zMid, 0, 0);
    const crupperFrame = markNamedPart(makeGroup('crupper_frame'));
    crupperFrame.position.set(0, -refTop[1], -refTop[2]);
    animGroup.add(crupperFrame);

    const padGeo = makeConformedSaddlePad(torsoSpec, L.zRear - 0.024 * S, L.zFront + 0.024 * S, {
        segZ: 14, segA: 24, spanAngleDeg: 184, thickness: L.padThick, clearance: L.padClear
    });
    crupperFrame.add(markNamedPart(makeMesh('crupper_gambeson_liner', padGeo, matPadding)));
    padGeo.dispose();

    const rearShellGeo = bakeConvexEdgeHighlight(makeConformedSaddlePad(torsoSpec, L.zRear, L.zMid + 0.035 * S, {
        segZ: 14, segA: 24, spanAngleDeg: 174, thickness: L.rearThick, clearance: L.rearClear
    }));
    const rearShellMesh = markNamedPart(makeMesh('crupper_rear_dome', rearShellGeo, matSteel));
    crupperFrame.add(rearShellMesh);
    rearShellGeo.dispose();

    const frontLameGeo = bakeConvexEdgeHighlight(makeConformedSaddlePad(torsoSpec, L.zMid - 0.015 * S, L.zFront, {
        segZ: 10, segA: 22, spanAngleDeg: 168, thickness: L.frontThick, clearance: L.frontClear
    }));
    const frontLameMesh = markNamedPart(makeMesh('crupper_front_lame', frontLameGeo, matSteel));
    crupperFrame.add(frontLameMesh);
    frontLameGeo.dispose();

    const buildArcTrim = (name, zPos, clearOff, spanDeg, rTube) => {
        const pts = [];
        const halfRad = (spanDeg * 0.5) * Math.PI / 180;
        for (let i = 0; i <= 14; i++) {
            const ang = -halfRad + (i / 14) * halfRad * 2;
            pts.push(torsoSpec.evalSurfaceAt(zPos, ang, clearOff));
        }
        const geo = bakeConvexEdgeHighlight(makeTaperedTube(pts, rTube, 18, 8, { profile: 'd_trim' }));
        crupperFrame.add(makeMesh(name, geo, matBrass));
        geo.dispose();
    };
    buildArcTrim('crupper_cantle_trim', L.zFront - 0.006 * S, L.frontClear + L.frontThick + 0.006 * S, 166, 0.012 * S);
    buildArcTrim('crupper_mid_seam_trim', L.zMid - 0.010 * S, L.frontClear + L.frontThick + 0.005 * S, 166, 0.011 * S);
    buildArcTrim('crupper_rear_rim_trim', L.zRear + 0.008 * S, L.rearClear + L.rearThick + 0.005 * S, 172, 0.011 * S);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hemAng = sgn * (85 * Math.PI / 180);
        const hemPts = [];
        for (let i = 0; i <= 10; i++) {
            const z = L.zRear + (i / 10) * (L.zFront - L.zRear);
            const off = (z > L.zMid - 0.015 * S ? L.frontClear + L.frontThick : L.rearClear + L.rearThick) + 0.005 * S;
            hemPts.push(torsoSpec.evalSurfaceAt(z, hemAng, off));
        }
        const hemGeo = bakeConvexEdgeHighlight(makeTaperedTube(hemPts, 0.010 * S, 14, 6, { profile: 'd_trim' }));
        crupperFrame.add(makeMesh(`crupper_hem_trim_${side}`, hemGeo, matBrass));
        hemGeo.dispose();
    }

    const dorsalPts = [];
    for (let i = 0; i <= 10; i++) {
        const z = L.zRear + 0.025 * S + (i / 10) * (L.zFront - L.zRear - 0.045 * S);
        const off = (z > L.zMid - 0.015 * S ? L.frontClear + L.frontThick : L.rearClear + L.rearThick) + 0.008 * S;
        dorsalPts.push(torsoSpec.evalSurfaceAt(z, 0, off));
    }
    const dorsalGeo = bakeConvexEdgeHighlight(makeTaperedTube(dorsalPts, [0.014 * S, 0.022 * S, 0.016 * S], 14, 8, {
        profile: 'blade_lock', normalHint: [0, 1, 0]
    }));
    crupperFrame.add(markNamedPart(makeMesh('crupper_dorsal_ridge', dorsalGeo, matBrass)));
    dorsalGeo.dispose();

    const tailHingePos = torsoSpec.evalSurfaceAt(L.zRear + 0.012 * S, 0, L.rearClear + L.rearThick * 0.65);
    const tailGuardPivot = markNamedPart(mountPivotAtLocal('tail_guard_pivot', crupperFrame, tailHingePos, {
        role: 'tail_guard_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 10] }, defaultOpenRatio: openAmount
    }));
    const tailGuardOffset = makeOffsetGroup(tailGuardPivot, 'tail_guard_offset', { rot: [-openAmount * 0.95, 0, 0] });

    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.034 * S, 0.008 * S, 2, 2.4));
    for (const [ki, kx] of [-0.048 * S, 0.048 * S].entries()) {
        const kn = makeMesh(`tail_hinge_knuckle_${ki + 1}`, knuckleGeo, matBrass);
        kn.position.set(kx, 0, 0);
        tailGuardOffset.add(kn);
    }
    knuckleGeo.dispose();

    const tailShieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.19 * S, 0.24 * S, 0.014 * S, 2.2, 0.85, { segX: 12, segY: 10, oval: 0.42 }));
    const tailShield = markNamedPart(makeMesh('tail_guard_shield', tailShieldGeo, matSteel));
    tailShield.position.set(0, -0.105 * S, -0.062 * S);
    tailShield.rotation.set(-0.46, Math.PI, 0);
    tailGuardOffset.add(tailShield);
    tailShieldGeo.dispose();

    const tailRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.19 * S, 0.020 * S, 0.008 * S, 2, 2.4));
    const tailRib = makeMesh('tail_guard_rib', tailRibGeo, matBrass);
    tailRib.position.set(0, -0.105 * S, -0.088 * S);
    tailRib.rotation.set(-0.46, 0, 0);
    tailGuardOffset.add(tailRib);
    tailRibGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', tailGuardOffset, [0, -0.085 * S, -0.102 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
    corePivot.add(makeMesh('tail_guard_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const strapAng = sgn * (28 * Math.PI / 180);
        const sStart = torsoSpec.evalSurfaceAt(L.zFront - 0.03 * S, strapAng, L.frontClear + L.frontThick + 0.008 * S);
        const sMidPt = torsoSpec.evalSurfaceAt(L.zFront + 0.05 * S, strapAng * 0.92, L.frontClear + 0.006 * S);
        const sEnd = torsoSpec.evalSurfaceAt(L.zFront + 0.13 * S, strapAng * 0.85, L.padClear + 0.008 * S);
        const strapGeo = makeTaperedTube([sStart, sMidPt, sEnd], 0.018 * S, 10, 6, { profile: 'strap' });
        crupperFrame.add(makeMesh(`crupper_cantle_strap_${side}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.052 * S, 0.005 * S, 2, 2.4));
        const buckle = makeMesh(`crupper_cantle_buckle_${side}`, buckleGeo, matBrass);
        buckle.position.set(...sMidPt);
        buckle.rotation.set(0.18, 0, -sgn * 0.45);
        crupperFrame.add(buckle);
        buckleGeo.dispose();

        const cinchAngA = sgn * (78 * Math.PI / 180);
        const cinchAngB = sgn * (108 * Math.PI / 180);
        const cPtA = torsoSpec.evalSurfaceAt(L.zMid + 0.08 * S, cinchAngA, L.frontClear + 0.006 * S);
        const cPtB = torsoSpec.evalSurfaceAt(L.zMid + 0.08 * S, cinchAngB, L.padClear + 0.006 * S);
        const cGeo = makeTaperedTube([cPtA, [cPtB[0] * 0.94, cPtB[1] - 0.04 * S, cPtB[2]]], 0.016 * S, 8, 6, { profile: 'strap' });
        crupperFrame.add(makeMesh(`crupper_cinch_strap_${side}`, cGeo, matLeather));
        cGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetAngles = [-72, -48, -24, 24, 48, 72];
    for (const [ri, deg] of rivetAngles.entries()) {
        const ang = deg * Math.PI / 180;
        const pFront = torsoSpec.evalSurfaceAt(L.zFront - 0.022 * S, ang, L.frontClear + L.frontThick + 0.004 * S);
        const rvF = makeMesh(`crupper_rivet_front_${ri + 1}`, rivetGeo, matBrass);
        rvF.position.set(...pFront);
        crupperFrame.add(rvF);

        const pMid = torsoSpec.evalSurfaceAt(L.zMid + 0.006 * S, ang, L.frontClear + L.frontThick + 0.004 * S);
        const rvM = makeMesh(`crupper_rivet_mid_${ri + 1}`, rivetGeo, matBrass);
        rvM.position.set(...pMid);
        crupperFrame.add(rvM);
    }
    rivetGeo.dispose();

    const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.zFront - 0.095 * S, 58 * Math.PI / 180, L.frontClear + L.frontThick + 0.018 * S);
    const pouchGroup = makeGroup('crupper_side_pouch');
    pouchGroup.position.set(...pouchFrame.pos);
    pouchGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...pouchFrame.normal));
    pouchGroup.rotateY((rand() - 0.5) * 0.08);
    const pouchBodyGeo = makeRoundedBox(0.095 * S, 0.044 * S, 0.115 * S, 0.014 * S, 2, 2.4);
    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.032 * S, 0.005 * S, 2, 2.4);
    pouchGroup.add(makeMesh('crupper_pouch_body', pouchBodyGeo, matLeather));
    const pouchClasp = makeMesh('crupper_pouch_clasp', pouchClaspGeo, matBrass);
    pouchClasp.position.set(0, 0.022 * S, 0.020 * S);
    pouchGroup.add(pouchClasp);
    crupperFrame.add(pouchGroup);
    pouchBodyGeo.dispose();
    pouchClaspGeo.dispose();

    if (armorTier >= 2) {
        const upVec = new THREE.Vector3(0, 1, 0);
        const rondelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rRondel, 0], [L.rRondel, 0.014 * S], [L.rRondel * 0.86, 0.020 * S], [0, 0.020 * S]
        ], 18));
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRondel * 0.84, 0.014 * S], [L.rRondel * 1.04, 0.014 * S], [L.rRondel * 1.04, 0.024 * S], [L.rRondel * 0.84, 0.024 * S]
        ], 18));
        const skirtGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.28 * S, 0.16 * S, 0.014 * S, 1.3, 0.45, { segX: 10, segY: 8, oval: 0.25 }));
        const skirtTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.018 * S, 0.020 * S, 0.006 * S, 2, 2.4));
        const strapBridgeGeo = makeRoundedBox(0.022 * S, 0.055 * S, 0.032 * S, 0.006 * S, 2, 2.3);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rFrame = torsoSpec.evalSurfaceFrameAt(L.zMid - 0.095 * S, sgn * (56 * Math.PI / 180), L.rearClear + L.rearThick - 0.002 * S);
            const rGroup = makeGroup(`crupper_rondel_${side}`);
            rGroup.position.set(...rFrame.pos);
            rGroup.quaternion.setFromUnitVectors(upVec, new THREE.Vector3(...rFrame.normal));
            const rMesh = markNamedPart(makeMesh(`crupper_rondel_disc_${side}`, rondelGeo, matSteel));
            rGroup.add(rMesh, makeMesh(`crupper_rondel_bezel_${side}`, bezelGeo, matBrass));
            mountSurfaceDecal(`crupper_heraldry_${side}`, rMesh, matHeraldry, [L.rRondel * 1.54, L.rRondel * 1.54], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: rGroup
            });
            crupperFrame.add(rGroup);

            const skirtAnchor = torsoSpec.evalSurfaceAt(L.zMid - 0.04 * S, sgn * (86 * Math.PI / 180), L.rearClear + L.rearThick * 0.6);
            const skirtPivot = markNamedPart(mountPivotAtLocal(`skirt_${side}_pivot`, crupperFrame, skirtAnchor, {
                role: 'flanchard_skirt', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: side === 'l' ? [-10, 38] : [-38, 10] }, defaultOpenRatio: openAmount
            }));
            const skirtOffset = makeOffsetGroup(skirtPivot, `skirt_${side}_offset`, { rot: [0, 0, sgn * openAmount * 0.35] });
            const skPlate = makeMesh(`crupper_skirt_plate_${side}`, skirtGeo, matSteel);
            skPlate.position.set(sgn * 0.012 * S, -0.078 * S, 0);
            skPlate.rotation.set(0, sgn * Math.PI * 0.5, 0);
            const skTrim = makeMesh(`crupper_skirt_trim_${side}`, skirtTrimGeo, matBrass);
            skTrim.position.set(sgn * 0.018 * S, -0.152 * S, 0);
            skTrim.rotation.set(0, Math.PI * 0.5, 0);
            skirtOffset.add(skPlate, skTrim);
            for (const [bi, bz] of [-0.075 * S, 0.075 * S].entries()) {
                const br = makeMesh(`crupper_skirt_hinge_${side}_${bi + 1}`, strapBridgeGeo, matLeather);
                br.position.set(-sgn * 0.004 * S, -0.005 * S, bz);
                skirtOffset.add(br);
            }
            addCollider({
                name: `col_skirt_${side}`, type: 'box', parentNode: skirtPivot,
                center: [sgn * 0.015 * S, -0.08 * S, 0], halfExtents: [0.025 * S, 0.085 * S, 0.14 * S], layer: 'equipment'
            });
        }
        rondelGeo.dispose();
        bezelGeo.dispose();
        skirtGeo.dispose();
        skirtTrimGeo.dispose();
        strapBridgeGeo.dispose();
    }

    if (armorTier >= 3) {
        const crestPts = [
            [-0.18 * S, 0], [-0.14 * S, 0.068 * S], [-0.04 * S, 0.095 * S],
            [0.08 * S, 0.088 * S], [0.16 * S, 0.045 * S], [0.19 * S, 0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.024 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }));
        const crestPos = torsoSpec.evalSurfaceAt(L.zMid + 0.02 * S, 0, L.frontClear + L.frontThick + 0.004 * S);
        const crestMesh = markNamedPart(makeMesh('crupper_grand_crest', crestGeo, matBrass));
        crestMesh.position.set(...crestPos);
        crupperFrame.add(crestMesh);
        crestGeo.dispose();

        const finialPos = torsoSpec.evalSurfaceAt(L.zMid + 0.02 * S, 0, L.frontClear + L.frontThick + 0.092 * S);
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        const finialMesh = makeMesh('crupper_crest_gem', finialGeo, matGem, false);
        finialMesh.position.set(...finialPos);
        crupperFrame.add(finialMesh);
        finialGeo.dispose();

        const tasselAnchor = torsoSpec.evalSurfaceAt(L.zRear + 0.05 * S, -46 * Math.PI / 180, L.rearClear + L.rearThick + 0.004 * S);
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', crupperFrame, tasselAnchor, {
            role: 'tassel_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] }
        }));
        const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.016 * S], [0.020 * S, 0.012 * S], [0.024 * S, -0.022 * S], [0, -0.022 * S]
        ], 12));
        tasselPivot.add(makeMesh('crupper_tassel_cap', tasselCapGeo, matBrass));
        tasselCapGeo.dispose();

        const tasselRig = makeSkinnedTube('crupper_braid_tassel', [
            [0, -0.015 * S, 0],
            [-0.025 * S, -0.10 * S, -0.025 * S],
            [-0.035 * S, -0.20 * S, -0.040 * S],
            [-0.028 * S, -0.29 * S, -0.048 * S]
        ], [0.018 * S, 0.028 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 12, radialSeg: 8
        });
        for (const b of tasselRig.bones) {
            registerJoint(b, { role: 'tassel_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const topCrestPt = torsoSpec.evalSurfaceAt(L.zMid, 0, L.frontClear + L.frontThick + (armorTier >= 3 ? 0.115 * S : 0.028 * S));
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('top_stack', crupperFrame, topCrestPt, [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('tail_fx', tailGuardOffset, [0, -0.22 * S, -0.11 * S], [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider([rearShellMesh, frontLameMesh], { name: 'col_crupper_main', type: 'box', parentNode: crupperFrame, layer: 'equipment' });
    addCollider({
        name: 'col_tail_guard', type: 'box', parentNode: tailGuardPivot,
        center: [0, -0.105 * S, -0.065 * S], halfExtents: [0.10 * S, 0.125 * S, 0.045 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}