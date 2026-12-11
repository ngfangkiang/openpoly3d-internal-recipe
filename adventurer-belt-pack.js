// Asset: adventurer_belt_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Wearable waist/sling belt pack with hinged top flap, recessed interior, conformed strap & asymmetric utility cluster.
export const meta = {
    id: 'adventurer_belt_pack',
    name: 'Adventurer Belt Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_pouch', 'utility_storage'],
    sceneTags: ['belt_pack', 'waist_pack', 'pouch', 'wearable', 'adventurer', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_leather', options: ['ranger_leather', 'urban_tech', 'royal_expedition'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packWidthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasUtilityCluster: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Belt Pack', values: { colorway: 'ranger_leather', strapMode: 'worn', packWidthRatio: 1.0, hasUtilityCluster: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'urban_tech', strapMode: 'tucked', packWidthRatio: 0.85, hasUtilityCluster: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Expedition', values: { colorway: 'royal_expedition', strapMode: 'worn', packWidthRatio: 1.25, hasUtilityCluster: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Open Raid', values: { colorway: 'urban_tech', strapMode: 'worn', packWidthRatio: 1.05, hasUtilityCluster: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Field Kit', values: { colorway: 'royal_expedition', strapMode: 'tucked', packWidthRatio: 1.15, hasUtilityCluster: true, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['explorer_leather_backpack', 'ranger_ammo_quiver', 'brass_field_compass', 'alchemist_potion_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_leather', 'urban_tech', 'royal_expedition'], 'ranger_leather');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packWidthRatio = clamp(options.packWidthRatio, 0.85, 1.25, 1.0);
    const hasUtilityCluster = options.hasUtilityCluster !== undefined ? Boolean(options.hasUtilityCluster) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packWidthRatio, hasUtilityCluster, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_leather: { primary: '#8C5832', trim: '#4F301B', lining: '#382418', hardware: '#D4A24C', cloth: '#3B8C5A', core: '#FF9E2C', badgeBg: '#5A3A22' },
        urban_tech: { primary: '#3A414A', trim: '#232830', lining: '#1A1E24', hardware: '#B8C4D0', cloth: '#2F6FD6', core: '#00E5FF', badgeBg: '#2A313B' },
        royal_expedition: { primary: '#2F579A', trim: '#6E4726', lining: '#241B29', hardware: '#D4A24C', cloth: '#C93B4B', core: '#FF3B6B', badgeBg: '#1F3A6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: 1
    });

    const packW = 0.34 * S * packWidthRatio;
    const packH = 0.165 * S;
    const packD = 0.135 * S;
    const backPadD = 0.022 * S;
    const L = strictLayout({
        S,
        packW,
        packH,
        packD,
        backPadW: packW * 1.06,
        backPadH: packH * 0.94,
        backPadD,
        bodyZ: backPadD + packD * 0.5 - 0.008 * S,
        swayPivotY: packH * 0.32,
        frontPocketW: packW * 0.68,
        frontPocketH: packH * 0.54,
        frontPocketD: 0.036 * S,
        lidHingeZ: backPadD - 0.004 * S,
        lidHingeY: packH * 0.48,
        lidThick: 0.022 * S,
        rFlask: 0.036 * S,
        flaskH: 0.115 * S,
        rCompass: 0.029 * S,
        rRoll: 0.032 * S,
        rollLen: packW * 0.72,
        strapW: 0.036 * S,
        strapT: 0.009 * S
    });

    const matLeather = makeMat('mat_pack_leather', 'primary_surface', {
        color: pal.primary, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_pack_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLining = makeMat('mat_pack_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matClothAccent = makeMat('mat_pack_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_pack_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCork = makeMat('mat_flask_wood', 'wood_natural', {
        color: '#B88958', roughness: 0.76, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
        color: '#C8F0FF', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 16;
        const r = 28;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, r);
        ctx.fill();

        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 6;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.roundRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2, r - 6);
        ctx.stroke();
        ctx.setLineDash([]);

        const cx = w * 0.5;
        const cy = h * 0.46;
        ctx.fillStyle = pal.hardware;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI / 2;
            const rad = i % 2 === 0 ? 44 : 16;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FIELD PACK', cx, h * 0.80, w - 64);
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_leather;
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.primary);
        if (matByName.mat_pack_trim) matByName.mat_pack_trim.color.set(p.trim);
        if (matByName.mat_pack_lining) matByName.mat_pack_lining.color.set(p.lining);
        if (matByName.mat_pack_cloth) matByName.mat_pack_cloth.color.set(p.cloth);
        if (matByName.mat_pack_hardware) matByName.mat_pack_hardware.color.set(p.hardware);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.core);
            setDayEmissive(matByName.mat_beacon_core, p.core, 0.22);
            setNightEmissive(matByName.mat_beacon_core, p.core, 1.35);
        }
    });

    // 1. Backplate, Lumbar Cushion, Rear Belt Keepers & Side D-Rings (mounted on animGroup at z = 0)
    const backPad = markNamedPart(makeMesh('back_pad_plate', makeRoundedBox(L.backPadW, L.backPadH, L.backPadD, 0.014 * S, 2, 2.4), matTrim));
    backPad.position.set(0, 0, L.backPadD * 0.5);
    animGroup.add(backPad);

    const lumbarCushion = makeMesh('lumbar_cushion_pad', makeRoundedBox(L.backPadW * 0.72, L.backPadH * 0.68, 0.012 * S, 0.008 * S, 2, 2.5), matLining);
    lumbarCushion.position.set(0, 0, 0.004 * S);
    animGroup.add(lumbarCushion);

    const rStud = 0.0065 * S;
    const studGeo = new THREE.CylinderGeometry(rStud, rStud, 0.008 * S, lodSeg(8, 6));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const loopX = sgn * L.backPadW * 0.31;
        const beltLoop = markNamedPart(makeMesh(`belt_loop_${sideTag}`, makeRoundedBox(0.036 * S, L.backPadH * 0.84, 0.018 * S, 0.006 * S, 2, 2.3), matLeather));
        beltLoop.position.set(loopX, 0, 0.007 * S);
        animGroup.add(beltLoop);

        for (const [rIdx, ySgn] of [-1, 1].entries()) {
            const rivet = makeMesh(`back_rivet_${sideTag}_${rIdx}`, studGeo, matHardware, false);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(loopX, ySgn * L.backPadH * 0.33, 0.001 * S);
            animGroup.add(rivet);
        }

        const anchorTab = makeMesh(`d_ring_tab_${sideTag}`, makeRoundedBox(0.032 * S, 0.042 * S, 0.014 * S, 0.005 * S, 2, 2.3), matTrim);
        anchorTab.position.set(sgn * (L.backPadW * 0.5 + 0.006 * S), 0.012 * S, L.backPadD * 0.55);
        animGroup.add(anchorTab);

        const dRing = makeMesh(`d_ring_${sideTag}`, new THREE.TorusGeometry(0.016 * S, 0.0045 * S, lodSeg(8, 6), lodSeg(14, 10)), matHardware);
        dRing.rotation.y = Math.PI * 0.5;
        dRing.position.set(sgn * (L.backPadW * 0.5 + 0.022 * S), 0.012 * S, L.backPadD * 0.55);
        animGroup.add(dRing);
    }

    if (strapMode === 'worn') {
        const slingGeo = makeTorsoConformedStrap(
            clr,
            [-L.backPadW * 0.5, 0.015 * S, L.backPadD * 0.55],
            [L.backPadW * 0.5, -0.018 * S, L.backPadD * 0.55],
            { mode: 'cross_chest', strapWidth: L.strapW, strapThick: L.strapT, clearance: 0.012 * S }
        );
        const slingMesh = markNamedPart(makeMesh('crossbody_strap', slingGeo, matTrim));
        animGroup.add(slingMesh);

        const halfWaistX = (clr.torsoHalfW || 0.21) * S * 1.06;
        const waistDepthZ = -(clr.torsoDepth || 0.20) * S * 0.92;
        for (const [idx, sgn] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'r' : 'l';
            const waistPts = [
                [sgn * (L.backPadW * 0.48), -0.006 * S, L.backPadD * 0.45],
                [sgn * (halfWaistX + 0.018 * S), -0.006 * S, waistDepthZ * 0.32],
                [sgn * (halfWaistX * 0.88), -0.006 * S, waistDepthZ * 0.86],
                [sgn * 0.032 * S, -0.006 * S, waistDepthZ]
            ];
            const waistBelt = markNamedPart(makeMesh(`waist_belt_${sideTag}`, makeTaperedTube(waistPts, [L.strapW * 0.52, L.strapW * 0.46], lodSeg(16, 10), lodSeg(8, 6), { profile: 'strap', aspect: 0.26, normalHint: [0, 1, 0] }), matTrim));
            animGroup.add(waistBelt);
        }

        const buckleBody = markNamedPart(makeMesh('waist_buckle_body', makeRoundedBox(0.072 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.4), matHardware));
        buckleBody.position.set(0, -0.006 * S, waistDepthZ - 0.003 * S);
        const buckleLatch = makeMesh('waist_buckle_latch', makeRoundedBox(0.026 * S, 0.034 * S, 0.022 * S, 0.004 * S, 2, 2.3), matTrim);
        buckleLatch.position.set(0, -0.006 * S, waistDepthZ - 0.005 * S);
        animGroup.add(buckleBody, buckleLatch);
    } else {
        const tuckedRoll = markNamedPart(makeMesh('tucked_strap_roll', makeRoundedBox(L.backPadW * 0.46, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.4), matTrim));
        tuckedRoll.position.set(0, -0.01 * S, 0.003 * S);
        const keeperClip = makeMesh('tucked_keeper_clip', makeRoundedBox(0.024 * S, 0.050 * S, 0.022 * S, 0.005 * S, 2, 2.3), matHardware);
        keeperClip.position.set(0, -0.01 * S, 0.002 * S);
        animGroup.add(tuckedRoll, keeperClip);
    }

    // 2. Main Articulated Pack Sway Pivot & Hollow Recessed Hull
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.backPadD * 0.65], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const hullY = -L.swayPivotY;
    const hullZ = L.packD * 0.5 - 0.004 * S;
    const packHull = markNamedPart(makeMesh('pack_main_hull', makeRecessedPanel(L.packW, L.packH, L.packD, 0.020 * S, L.packH * 0.58, 0.014 * S, { upAxis: '+y' }), matLeather));
    packHull.position.set(0, hullY, hullZ);
    packSwayPivot.add(packHull);

    const bottomSkid = makeMesh('pack_bottom_skid', makeRoundedBox(L.packW * 0.88, 0.016 * S, L.packD * 0.84, 0.007 * S, 2, 2.3), matTrim);
    bottomSkid.position.set(0, hullY - L.packH * 0.5 - 0.004 * S, hullZ);
    packSwayPivot.add(bottomSkid);

    // Interior Cavity Contents (visible when lid opens)
    const liningPad = makeMesh('interior_lining_pad', makeRoundedBox(L.packW - 0.048 * S, 0.014 * S, L.packD - 0.048 * S, 0.004 * S, 1, 2.0), matLining);
    liningPad.position.set(0, hullY - L.packH * 0.08, hullZ);
    const fieldJournal = makeMesh('interior_field_journal', makeRoundedBox(L.packW * 0.42, 0.068 * S, 0.026 * S, 0.005 * S, 2, 2.2), matClothAccent);
    fieldJournal.position.set(-L.packW * 0.14, hullY + L.packH * 0.14, hullZ - 0.008 * S);
    fieldJournal.rotation.set(0.06, 0.14, -0.05);
    const journalPages = makeMesh('interior_journal_pages', makeRoundedBox(L.packW * 0.38, 0.060 * S, 0.018 * S, 0.003 * S, 1, 2.0), matCork);
    journalPages.position.set(-L.packW * 0.14, hullY + L.packH * 0.148, hullZ - 0.008 * S);
    journalPages.rotation.copy(fieldJournal.rotation);
    packSwayPivot.add(liningPad, fieldJournal, journalPages);

    const vialPts = [[0, 0], [0.018 * S, 0.002 * S], [0.020 * S, 0.032 * S], [0.010 * S, 0.050 * S], [0.011 * S, 0.066 * S], [0, 0.068 * S]];
    const interiorVial = makeMesh('interior_potion_vial', makeLatheProfile(vialPts, lodSeg(14, 10)), matCore, false);
    interiorVial.position.set(L.packW * 0.20, hullY - L.packH * 0.02, hullZ + 0.006 * S);
    interiorVial.rotation.z = 0.08;
    const vialCork = makeMesh('interior_vial_cork', new THREE.CylinderGeometry(0.009 * S, 0.007 * S, 0.016 * S, lodSeg(8, 6)), matCork);
    vialCork.position.set(L.packW * 0.195, hullY + L.packH * 0.39, hullZ + 0.006 * S);
    vialCork.rotation.z = 0.08;
    packSwayPivot.add(interiorVial, vialCork);

    // Front Zippered Secondary Pocket + Piping Welts
    const frontPocketZ = hullZ + L.packD * 0.5 + L.frontPocketD * 0.5 - 0.010 * S;
    const frontPocket = markNamedPart(makeMesh('pack_front_pocket', makeRoundedBox(L.frontPocketW, L.frontPocketH, L.frontPocketD, 0.012 * S, 2, 2.4), matLeather));
    frontPocket.position.set(0, hullY - L.packH * 0.10, frontPocketZ);
    packSwayPivot.add(frontPocket);

    const zipTrack = makeMesh('front_zip_track', makeRoundedBox(L.frontPocketW * 0.86, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2), matHardware);
    zipTrack.position.set(0, hullY + L.frontPocketH * 0.24 - L.packH * 0.10, frontPocketZ + L.frontPocketD * 0.5 + 0.001 * S);
    const zipPull = makeMesh('front_zip_pull', makeRoundedBox(0.014 * S, 0.028 * S, 0.007 * S, 0.003 * S, 2, 2.3), matHardware);
    zipPull.position.set(L.frontPocketW * 0.24, hullY + L.frontPocketH * 0.12 - L.packH * 0.10, frontPocketZ + L.frontPocketD * 0.5 + 0.006 * S);
    zipPull.rotation.set(-0.22, 0, -0.18);
    packSwayPivot.add(zipTrack, zipPull);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const weltPts = [
            [sgn * L.packW * 0.44, hullY - L.packH * 0.40, hullZ + L.packD * 0.44],
            [sgn * L.packW * 0.45, hullY, hullZ + L.packD * 0.48],
            [sgn * L.packW * 0.44, hullY + L.packH * 0.40, hullZ + L.packD * 0.44]
        ];
        const welt = makeMesh(`front_trim_welt_${sideTag}`, makeTaperedTube(weltPts, [0.007 * S, 0.008 * S, 0.007 * S], lodSeg(10, 6), lodSeg(6, 5)), matTrim);
        packSwayPivot.add(welt);
    }

    // 3. Hinged Top Flap Lid (Zeroed Rest Pose + makeOffsetGroup for openAmount)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', packSwayPivot, [0, hullY + L.packH * 0.48, hullZ - L.packD * 0.46], {
        role: 'flap_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const flapTopPanel = markNamedPart(makeMesh('flap_top_panel', makeRoundedBox(L.packW * 1.03, L.lidThick, L.packD * 1.04, 0.010 * S, 2, 2.4), matLeather));
    flapTopPanel.position.set(0, L.lidThick * 0.5 + 0.006 * S, L.packD * 0.50);
    lidOpenOffset.add(flapTopPanel);

    const flapFrontDrop = makeMesh('flap_front_drop', makeRoundedBox(L.packW * 0.96, 0.056 * S, 0.020 * S, 0.008 * S, 2, 2.4), matLeather);
    flapFrontDrop.position.set(0, -0.016 * S, L.packD * 1.01);
    flapFrontDrop.rotation.x = -0.14;
    lidOpenOffset.add(flapFrontDrop);

    const handlePts = [
        [-0.058 * S, L.lidThick + 0.004 * S, 0.022 * S],
        [-0.036 * S, L.lidThick + 0.036 * S, 0.024 * S],
        [0.036 * S, L.lidThick + 0.036 * S, 0.024 * S],
        [0.058 * S, L.lidThick + 0.004 * S, 0.022 * S]
    ];
    const grabHandle = markNamedPart(makeMesh('flap_grab_handle', makeTaperedTube(handlePts, [0.009 * S, 0.011 * S, 0.011 * S, 0.009 * S], lodSeg(14, 8), lodSeg(8, 6), { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), matTrim));
    lidOpenOffset.add(grabHandle);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const sx = sgn * L.packW * 0.30;
        const flapStrapTop = makeMesh(`flap_strap_top_${sideTag}`, makeRoundedBox(0.026 * S, 0.009 * S, L.packD * 0.92, 0.003 * S, 1, 2.2), matTrim);
        flapStrapTop.position.set(sx, L.lidThick + 0.008 * S, L.packD * 0.52);
        const flapStrapDrop = makeMesh(`flap_strap_drop_${sideTag}`, makeRoundedBox(0.026 * S, 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.2), matTrim);
        flapStrapDrop.position.set(sx, -0.020 * S, L.packD * 1.026);
        flapStrapDrop.rotation.x = -0.14;
        const flapBuckle = markNamedPart(makeMesh(`flap_buckle_${sideTag}`, makeRoundedBox(0.034 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), matHardware));
        flapBuckle.position.set(sx, -0.032 * S, L.packD * 1.034);
        flapBuckle.rotation.x = -0.14;
        lidOpenOffset.add(flapStrapTop, flapStrapDrop, flapBuckle);
    }

    mountSurfaceDecal('flap_emblem_decal', flapTopPanel, matEmblemDecal, [L.packW * 0.36, L.packD * 0.56], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.010 * S], conformToSurface: 'auto', parent: lidOpenOffset
    });

    // 4. Asymmetric Narrative Utility Cluster (Canteen Flask, Brass Compass Beacon, Underside Tool Roll)
    if (hasUtilityCluster) {
        // Right Flank (-X): Tilted Trail Canteen Flask in Leather Cradle
        const flaskGroup = makeGroup('side_flask_cluster');
        flaskGroup.position.set(-L.packW * 0.5 - L.rFlask * 0.85, hullY - 0.004 * S, hullZ + 0.004 * S);
        flaskGroup.rotation.set(0.04 + (rand() - 0.5) * 0.05, 0, 0.09);
        packSwayPivot.add(flaskGroup);

        const flaskProfile = [
            [0, -L.flaskH * 0.5],
            [L.rFlask * 0.78, -L.flaskH * 0.48],
            [L.rFlask, -L.flaskH * 0.25],
            [L.rFlask * 0.98, L.flaskH * 0.18],
            [L.rFlask * 0.42, L.flaskH * 0.36],
            [L.rFlask * 0.46, L.flaskH * 0.48],
            [0, L.flaskH * 0.50]
        ];
        const flaskBody = markNamedPart(makeMesh('side_flask_body', makeLatheProfile(flaskProfile, lodSeg(18, 12)), matClothAccent));
        const flaskCollar = makeMesh('side_flask_collar', new THREE.TorusGeometry(L.rFlask * 0.44, 0.005 * S, lodSeg(8, 6), lodSeg(14, 10)), matHardware);
        flaskCollar.rotation.x = Math.PI * 0.5;
        flaskCollar.position.y = L.flaskH * 0.40;
        const flaskCork = makeMesh('side_flask_cork', new THREE.CylinderGeometry(L.rFlask * 0.34, L.rFlask * 0.28, 0.018 * S, lodSeg(10, 6)), matCork);
        flaskCork.position.y = L.flaskH * 0.54;
        const flaskCradle = makeMesh('side_flask_cradle', new THREE.TorusGeometry(L.rFlask * 1.04, 0.007 * S, lodSeg(8, 6), lodSeg(16, 10)), matTrim);
        flaskCradle.rotation.x = Math.PI * 0.5;
        flaskCradle.position.y = -L.flaskH * 0.05;
        const flaskBridge = makeMesh('side_flask_bridge', makeRoundedBox(0.036 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.2), matTrim);
        flaskBridge.position.set(L.rFlask * 0.85, -L.flaskH * 0.05, 0);
        flaskGroup.add(flaskBody, flaskCollar, flaskCork, flaskCradle, flaskBridge);

        // Left Flank (+X): Brass Carabiner + Glowing Compass Beacon (core_pivot)
        const carabiner = markNamedPart(makeMesh('side_carabiner', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, lodSeg(8, 6), lodSeg(14, 10)), matHardware));
        carabiner.position.set(L.packW * 0.5 + 0.016 * S, hullY + 0.026 * S, hullZ + 0.012 * S);
        carabiner.rotation.set(0.18, 0.24, 0);
        packSwayPivot.add(carabiner);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [L.packW * 0.5 + 0.022 * S, hullY - 0.016 * S, hullZ + 0.016 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const bezelPts = [
            [0, -0.012 * S],
            [L.rCompass * 0.92, -0.012 * S],
            [L.rCompass * 1.06, -0.004 * S],
            [L.rCompass * 1.06, 0.008 * S],
            [L.rCompass * 0.88, 0.012 * S],
            [0, 0.010 * S]
        ];
        const compassBezel = markNamedPart(makeMesh('compass_bezel', makeLatheProfile(bezelPts, lodSeg(18, 12)), matHardware));
        compassBezel.rotation.z = -Math.PI * 0.5;
        const compassCore = makeMesh('compass_glow_core', new THREE.CylinderGeometry(L.rCompass * 0.78, L.rCompass * 0.78, 0.008 * S, lodSeg(16, 10)), matCore, false);
        compassCore.rotation.z = -Math.PI * 0.5;
        compassCore.position.x = 0.008 * S;
        const compassDome = makeMesh('compass_glass_dome', new THREE.SphereGeometry(L.rCompass * 0.80, lodSeg(14, 10), lodSeg(10, 8), 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
        compassDome.rotation.z = -Math.PI * 0.5;
        compassDome.position.x = 0.010 * S;
        corePivot.add(compassBezel, compassCore, compassDome);

        // Underside (-Y): Rolled Expedition Map / Tool Roll + Twin Cinch Straps
        const rollPts = [
            [0, -L.rollLen * 0.5],
            [L.rRoll * 0.88, -L.rollLen * 0.48],
            [L.rRoll, -L.rollLen * 0.30],
            [L.rRoll * 0.96, 0],
            [L.rRoll, L.rollLen * 0.30],
            [L.rRoll * 0.88, L.rollLen * 0.48],
            [0, L.rollLen * 0.5]
        ];
        const underRoll = markNamedPart(makeMesh('under_tool_roll', makeLatheProfile(rollPts, lodSeg(16, 10)), matCork));
        underRoll.rotation.z = -Math.PI * 0.5;
        underRoll.position.set(0, hullY - L.packH * 0.5 - L.rRoll * 0.86, hullZ - 0.004 * S);
        packSwayPivot.add(underRoll);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'r' : 'l';
            const strapRing = makeMesh(`under_roll_strap_${sideTag}`, new THREE.TorusGeometry(L.rRoll * 1.06, 0.006 * S, lodSeg(8, 6), lodSeg(16, 10)), matTrim);
            strapRing.rotation.y = Math.PI * 0.5;
            strapRing.position.set(sgn * L.rollLen * 0.30, hullY - L.packH * 0.5 - L.rRoll * 0.86, hullZ - 0.004 * S);
            const strapAnchor = makeMesh(`under_roll_buckle_${sideTag}`, makeRoundedBox(0.018 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.2), matHardware);
            strapAnchor.position.set(sgn * L.rollLen * 0.30, hullY - L.packH * 0.5 - 0.008 * S, hullZ + L.rRoll * 0.72);
            packSwayPivot.add(strapRing, strapAnchor);
        }
    }

    // 5. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, hullY + L.packH * 0.14, hullZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOpenOffset, [0, L.lidThick + 0.014 * S, L.packD * 0.50], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_belt_pack_body', type: 'box', parentNode: packSwayPivot,
        center: [0, hullY - (hasUtilityCluster ? 0.02 * S : 0), hullZ + 0.01 * S],
        halfExtents: [L.packW * (hasUtilityCluster ? 0.66 : 0.54), L.packH * (hasUtilityCluster ? 0.72 : 0.55), L.packD * 0.66],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_pack_lid', type: 'box', parentNode: lidOpenOffset,
        center: [0, L.lidThick * 0.5, L.packD * 0.50],
        halfExtents: [L.packW * 0.52, L.lidThick * 0.85, L.packD * 0.54],
        layer: 'equipment'
    });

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