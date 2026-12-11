// Asset: tactical_ammo_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Modular MOLLE tactical ammo pouch with articulated top flap, sliding magazine cluster, and optional torso-conformed harness.

export const meta = {
    id: 'tactical_ammo_pouch',
    name: 'Tactical Ammo Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'openable_flap', 'ammo_storage'],
    sceneTags: ['ammo_pouch', 'tactical', 'military', 'wearable', 'back_mount', 'molle', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'night_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        pouchCells: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        hasSideGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger 3-Cell Loadout',
            values: { colorway: 'ranger_olive', strapMode: 'tucked', pouchCells: 3, openAmount: 0.25, hasSideGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Cell Scout',
            values: { colorway: 'coyote_tan', strapMode: 'tucked', pouchCells: 2, openAmount: 0.0, hasSideGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Cell Harness',
            values: { colorway: 'coyote_tan', strapMode: 'worn', pouchCells: 4, openAmount: 0.5, hasSideGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Quick-Draw',
            values: { colorway: 'night_ops', strapMode: 'worn', pouchCells: 3, openAmount: 1.0, hasSideGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth 4-Cell Slick',
            values: { colorway: 'night_ops', strapMode: 'tucked', pouchCells: 4, openAmount: 0.0, hasSideGear: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'modular_plate_carrier', 'riflemans_ammo_crate', 'tactical_nvg_goggles'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'night_ops'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pouchCells = clampInt(options.pouchCells, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pouchCells, openAmount, hasSideGear, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: {
            cordura: '#45543E',
            webbing: '#313B2C',
            polymer: '#2B3036',
            hardware: '#6B747E',
            brass: '#D4A24C',
            glow: '#39FF88',
            patchBg: '#2C3528',
            patchInk: '#E4D8B4'
        },
        coyote_tan: {
            cordura: '#9A7D56',
            webbing: '#6E5638',
            polymer: '#38322C',
            hardware: '#5E646C',
            brass: '#D9A94E',
            glow: '#FF9E2C',
            patchBg: '#52402B',
            patchInk: '#F4E8CF'
        },
        night_ops: {
            cordura: '#343A42',
            webbing: '#23282F',
            polymer: '#1D2127',
            hardware: '#8B96A4',
            brass: '#D4A24C',
            glow: '#00E5FF',
            patchBg: '#1E232B',
            patchInk: '#9CEBFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const cellW = 0.082 * S;
    const wallT = 0.014 * S;
    const pouchW = (pouchCells * cellW) + (wallT * 2);
    const pouchH = 0.235 * S;
    const pouchD = 0.118 * S;
    const backPlateT = 0.018 * S;
    const backClearZ = Math.max(0.012 * S, (clr.backClearZ || 0.014) * 0.35 * S);

    const L = strictLayout({
        S,
        pouchCells,
        cellW,
        wallT,
        pouchW,
        pouchH,
        pouchD,
        backPlateW: pouchW + 0.024 * S,
        backPlateH: pouchH + 0.036 * S,
        backPlateT,
        backClearZ,
        swayY: pouchH * 0.42,
        swayZ: backClearZ + backPlateT * 0.5,
        bodyCenterY: -pouchH * 0.42,
        bodyCenterZ: pouchD * 0.5 + 0.008 * S,
        recessDepth: pouchH * 0.68,
        flapHingeY: pouchH * 0.075,
        flapHingeZ: 0.008 * S,
        lidThick: 0.022 * S,
        magW: cellW * 0.72,
        magH: pouchH * 0.94,
        magD: pouchD * 0.56,
        magBaseY: -pouchH * 0.36,
        magBaseZ: pouchD * 0.5 + 0.008 * S,
        rSnap: 0.011 * S,
        rGrommet: 0.010 * S,
        rCartridge: 0.0065 * S,
        rChem: 0.011 * S,
        rCarabiner: 0.018 * S
    });

    const matCordura = makeMat('mat_pouch_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_pouch_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.72, metalness: 0.03, microKind: 'cloth', weathering: 'subtle'
    });
    const matPolymer = makeMat('mat_pouch_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.46, metalness: 0.06, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_pouch_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_chem_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.patchInk;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.68);
        ctx.lineTo(82, h * 0.28);
        ctx.lineTo(118, h * 0.68);
        ctx.lineTo(100, h * 0.68);
        ctx.lineTo(82, h * 0.48);
        ctx.lineTo(64, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('5.56 NATO', 142, h * 0.40, w - 168);
        ctx.font = 'bold 30px monospace';
        ctx.fillText(`AP-${pouchCells * 30} // MOLLE`, 144, h * 0.70, w - 168);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: true });

    const matTopIdDecal = makeCanvasDecal('mat_top_id_strip', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.patchInk;
        ctx.font = 'bold 36px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMMO // TACT-04', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 128, roughness: 0.76, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_pouch_cordura) matByName.mat_pouch_cordura.color.set(p.cordura);
        if (matByName.mat_pouch_webbing) matByName.mat_pouch_webbing.color.set(p.webbing);
        if (matByName.mat_pouch_polymer) matByName.mat_pouch_polymer.color.set(p.polymer);
        if (matByName.mat_pouch_hardware) matByName.mat_pouch_hardware.color.set(p.hardware);
        if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
        if (matByName.mat_chem_glow) {
            matByName.mat_chem_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_chem_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_chem_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Backplate, MOLLE Attachment Straps & Optional Torso Harness (on animGroup) ----
    const backPlate = markNamedPart(makeMesh(
        'molle_backplate',
        makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateT, 0.008 * S, 2, 2.3),
        matWebbing
    ));
    backPlate.position.set(0, 0, L.backClearZ);
    animGroup.add(backPlate);

    const rearStrapCount = Math.max(2, L.pouchCells);
    for (let i = 0; i < rearStrapCount; i++) {
        const frac = rearStrapCount === 1 ? 0 : (i / (rearStrapCount - 1)) - 0.5;
        const sx = frac * (L.pouchW - 0.055 * S);
        const rearStrap = makeMesh(
            `molle_rear_strap_${i + 1}`,
            makeRoundedBox(0.028 * S, L.backPlateH * 0.86, 0.009 * S, 0.003 * S, 2, 2.2),
            matCordura
        );
        rearStrap.position.set(sx, 0, L.backClearZ - L.backPlateT * 0.5 - 0.002 * S);
        animGroup.add(rearStrap);

        const snapGeo = makeLatheProfile([
            [0, 0], [L.rSnap, 0], [L.rSnap, 0.004 * S], [L.rSnap * 0.72, 0.007 * S], [0, 0.007 * S]
        ], 10);
        const snapBtn = makeMesh(`molle_rear_snap_${i + 1}`, snapGeo, matHardware);
        snapBtn.rotation.x = -Math.PI * 0.5;
        snapBtn.position.set(sx, -L.backPlateH * 0.34, L.backClearZ - L.backPlateT * 0.5 - 0.004 * S);
        animGroup.add(snapBtn);

        const topDLoop = makeMesh(
            `molle_top_dring_${i + 1}`,
            makeRoundedBox(0.032 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4),
            matHardware
        );
        topDLoop.position.set(sx, L.backPlateH * 0.48, L.backClearZ + 0.004 * S);
        animGroup.add(topDLoop);
    }

    if (strapMode === 'worn') {
        const strapAnchorYTop = L.backPlateH * 0.36;
        const strapAnchorYBot = -L.backPlateH * 0.36;
        const strapAnchorX = L.backPlateW * 0.36;
        const strapZ = L.backClearZ + 0.004 * S;

        const slingGeo = makeTorsoConformedStrap(
            clr,
            [-strapAnchorX, strapAnchorYTop, strapZ],
            [strapAnchorX, strapAnchorYBot, strapZ],
            { mode: 'cross_chest', strapWidth: 0.042 * S, strapThick: 0.010 * S, clearance: 0.014 * S }
        );
        animGroup.add(markNamedPart(makeMesh('harness_cross_chest_strap', slingGeo, matWebbing)));

        const shoulderStrapGeo = makeTorsoConformedStrap(
            clr,
            [strapAnchorX, strapAnchorYTop, strapZ],
            [strapAnchorX * 0.92, strapAnchorYBot, strapZ],
            { mode: 'over_shoulder', strapWidth: 0.038 * S, strapThick: 0.009 * S, clearance: 0.014 * S }
        );
        animGroup.add(markNamedPart(makeMesh('harness_shoulder_strap', shoulderStrapGeo, matWebbing)));

        for (const [idx, sx] of [-strapAnchorX, strapAnchorX].entries()) {
            const clasp = makeMesh(
                `harness_anchor_clasp_${idx + 1}`,
                makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.3),
                matPolymer
            );
            clasp.position.set(sx, strapAnchorYTop, strapZ + 0.006 * S);
            animGroup.add(clasp);
        }
    }

    // ---- 2. Articulated Pouch Body Pivot (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const pouchBody = markNamedPart(makeMesh(
        'pouch_main_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, L.wallT, L.recessDepth, 0.008 * S, { upAxis: '+y' }),
        matCordura
    ));
    pouchBody.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(pouchBody);

    const rubberBase = markNamedPart(makeMesh(
        'pouch_reinforced_base',
        makeRoundedBox(L.pouchW + 0.010 * S, 0.026 * S, L.pouchD + 0.010 * S, 0.007 * S, 2, 2.4),
        matPolymer
    ));
    rubberBase.position.set(0, L.bodyCenterY - L.pouchH * 0.5 + 0.008 * S, L.bodyCenterZ);
    packSwayPivot.add(rubberBase);

    const topCollarTrim = makeMesh(
        'pouch_mouth_binding',
        makeRoundedBox(L.pouchW + 0.008 * S, 0.016 * S, L.pouchD + 0.008 * S, 0.005 * S, 2, 2.3),
        matWebbing
    );
    topCollarTrim.position.set(0, L.bodyCenterY + L.pouchH * 0.5 - 0.009 * S, L.bodyCenterZ);
    packSwayPivot.add(topCollarTrim);

    // Internal magazine bay dividers & underside drain grommets
    for (let i = 1; i < L.pouchCells; i++) {
        const dx = -L.pouchW * 0.5 + L.wallT + i * L.cellW;
        const divider = makeMesh(
            `pouch_bay_divider_${i}`,
            makeRoundedBox(0.009 * S, L.recessDepth * 0.92, L.pouchD - L.wallT * 2.1, 0.003 * S, 1, 2.2),
            matWebbing
        );
        divider.position.set(dx, L.bodyCenterY + L.pouchH * 0.5 - L.recessDepth * 0.5, L.bodyCenterZ);
        packSwayPivot.add(divider);
    }

    for (let i = 0; i < L.pouchCells; i++) {
        const cx = -L.pouchW * 0.5 + L.wallT + (i + 0.5) * L.cellW;
        const gromGeo = makeLatheProfile([
            [0, 0], [L.rGrommet, 0], [L.rGrommet, 0.005 * S], [L.rGrommet * 0.55, 0.005 * S], [0, 0.002 * S]
        ], 10);
        const grommet = makeMesh(`pouch_drain_grommet_${i + 1}`, gromGeo, matHardware);
        grommet.rotation.x = Math.PI;
        grommet.position.set(cx, L.bodyCenterY - L.pouchH * 0.5 - 0.004 * S, L.bodyCenterZ);
        packSwayPivot.add(grommet);
    }

    // Front PALS / MOLLE horizontal webbing rows + vertical bar-tacks + Velcro morale patch
    const frontFaceZ = L.bodyCenterZ + L.pouchD * 0.5;
    for (let row = 0; row < 3; row++) {
        const wy = L.bodyCenterY - L.pouchH * 0.24 + row * (0.056 * S);
        const palsBar = makeMesh(
            `front_molle_row_${row + 1}`,
            makeRoundedBox(L.pouchW * 0.94, 0.026 * S, 0.011 * S, 0.003 * S, 2, 2.2),
            matWebbing
        );
        palsBar.position.set(0, wy, frontFaceZ + 0.005 * S);
        packSwayPivot.add(palsBar);

        for (let t = 0; t <= L.pouchCells; t++) {
            const tx = -L.pouchW * 0.42 + (t / L.pouchCells) * (L.pouchW * 0.84);
            const tack = makeMesh(
                `front_molle_tack_${row + 1}_${t + 1}`,
                makeRoundedBox(0.007 * S, 0.028 * S, 0.014 * S, 0.002 * S, 1, 2.1),
                matPolymer
            );
            tack.position.set(tx, wy, frontFaceZ + 0.006 * S);
            packSwayPivot.add(tack);
        }
    }

    const velcroPad = markNamedPart(makeMesh(
        'front_velcro_patch_pad',
        makeRoundedBox(L.pouchW * 0.66, 0.068 * S, 0.010 * S, 0.004 * S, 2, 2.2),
        matPolymer
    ));
    velcroPad.position.set(0, L.bodyCenterY + L.pouchH * 0.24, frontFaceZ + 0.006 * S);
    packSwayPivot.add(velcroPad);

    mountSurfaceDecal('decal_front_morale_patch', velcroPad, matPatchDecal, [L.pouchW * 0.60, 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: packSwayPivot
    });

    // Lower front receiver buckle for the hinged flap
    const lowerBuckle = markNamedPart(makeMesh(
        'front_buckle_receiver',
        makeRoundedBox(0.052 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.4),
        matPolymer
    ));
    lowerBuckle.position.set(0, L.bodyCenterY - L.pouchH * 0.24, frontFaceZ + 0.016 * S);
    packSwayPivot.add(lowerBuckle);

    const buckleReleaseL = makeMesh('front_buckle_prong_l', makeRoundedBox(0.010 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.2), matHardware);
    buckleReleaseL.position.set(-0.028 * S, L.bodyCenterY - L.pouchH * 0.24, frontFaceZ + 0.016 * S);
    const buckleReleaseR = makeMesh('front_buckle_prong_r', makeRoundedBox(0.010 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.2), matHardware);
    buckleReleaseR.position.set(0.028 * S, L.bodyCenterY - L.pouchH * 0.24, frontFaceZ + 0.016 * S);
    packSwayPivot.add(buckleReleaseL, buckleReleaseR);

    // ---- 3. Sliding Magazine Cluster (pouch_slide_pivot -> mag_slide_offset) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.magBaseY, L.magBaseZ], {
        role: 'ammo_extract',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, 0.11 * S] },
        defaultOpenRatio: openAmount * 0.45
    }));
    const magSlideOffset = makeOffsetGroup(pouchSlidePivot, 'mag_slide_offset', {
        pos: [0, openAmount * 0.055 * S, 0]
    });

    for (let i = 0; i < L.pouchCells; i++) {
        const mx = -L.pouchW * 0.5 + L.wallT + (i + 0.5) * L.cellW;
        const magGroup = makeGroup(`magazine_unit_${i + 1}`);
        magGroup.position.set(mx, 0, 0);
        magGroup.rotation.z = (rand() - 0.5) * 0.045;
        magSlideOffset.add(magGroup);

        const magBody = makeMesh(
            `magazine_body_${i + 1}`,
            makeRoundedBox(L.magW, L.magH, L.magD, 0.007 * S, 2, 2.4, 0.96),
            matPolymer
        );
        magGroup.add(magBody);

        const magRib = makeMesh(
            `magazine_rib_${i + 1}`,
            makeRoundedBox(L.magW + 0.005 * S, 0.022 * S, L.magD + 0.005 * S, 0.004 * S, 2, 2.3),
            matWebbing
        );
        magRib.position.set(0, L.magH * 0.20, 0);
        magGroup.add(magRib);

        const magFeedLip = makeMesh(
            `magazine_feed_lip_${i + 1}`,
            makeRoundedBox(L.magW * 0.88, 0.016 * S, L.magD * 0.86, 0.004 * S, 2, 2.3),
            matHardware
        );
        magFeedLip.position.set(0, L.magH * 0.5 - 0.004 * S, 0);
        magGroup.add(magFeedLip);

        // Dual brass 5.56mm rounds seated in the top feed lips
        for (const [rIdx, rz] of [-L.magD * 0.18, L.magD * 0.18].entries()) {
            const roundGeo = makeLatheProfile([
                [0, 0], [L.rCartridge, 0], [L.rCartridge, 0.024 * S],
                [L.rCartridge * 0.65, 0.032 * S], [L.rCartridge * 0.52, 0.044 * S], [0, 0.052 * S]
            ], 8);
            const roundMesh = makeMesh(`ammo_round_${i + 1}_${rIdx + 1}`, roundGeo, matBrass);
            roundMesh.rotation.z = -Math.PI * 0.5;
            roundMesh.position.set(-0.022 * S, L.magH * 0.5 + 0.006 * S, rz);
            magGroup.add(roundMesh);
        }

        // Rubberized ranger pull-loop on the center magazine
        if (i === Math.floor(L.pouchCells / 2)) {
            const loopPts = [
                [-L.magW * 0.34, L.magH * 0.46, 0],
                [-L.magW * 0.38, L.magH * 0.62, 0.004 * S],
                [0, L.magH * 0.67, 0.008 * S],
                [L.magW * 0.38, L.magH * 0.62, 0.004 * S],
                [L.magW * 0.34, L.magH * 0.46, 0]
            ];
            magGroup.add(markNamedPart(makeMesh(
                'magazine_ranger_pull_loop',
                makeTaperedTube(loopPts, 0.006 * S, 12, 6, { profile: 'strap', aspect: 1.8 }),
                matPolymer
            )));
        }
    }

    // ---- 4. Articulated Top Flap Lid (flap_lid_pivot -> flap_lid_offset) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.flapHingeY, L.flapHingeZ], {
        role: 'pouch_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.48), 0, 0]
    });

    const flapTop = markNamedPart(makeMesh(
        'flap_lid_top_panel',
        makeRoundedBox(L.pouchW + 0.012 * S, L.lidThick, L.pouchD + 0.024 * S, 0.008 * S, 2, 2.4),
        matCordura
    ));
    flapTop.position.set(0, L.lidThick * 0.5, (L.pouchD + 0.020 * S) * 0.5);
    flapLidOffset.add(flapTop);

    const flapFrontDropH = L.pouchH * 0.42;
    const flapFrontLip = markNamedPart(makeMesh(
        'flap_lid_front_lip',
        makeRoundedBox(L.pouchW + 0.010 * S, flapFrontDropH, L.lidThick * 0.92, 0.008 * S, 2, 2.3),
        matCordura
    ));
    flapFrontLip.position.set(0, -flapFrontDropH * 0.46 + 0.006 * S, L.pouchD + 0.018 * S);
    flapLidOffset.add(flapFrontLip);

    const flapStrap = makeMesh(
        'flap_buckle_strap',
        makeRoundedBox(0.040 * S, flapFrontDropH * 0.95, 0.012 * S, 0.003 * S, 2, 2.2),
        matWebbing
    );
    flapStrap.position.set(0, -flapFrontDropH * 0.48, L.pouchD + 0.025 * S);
    flapLidOffset.add(flapStrap);

    const flapPullTab = markNamedPart(makeMesh(
        'flap_rubber_pull_tab',
        makeRoundedBox(0.056 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, 2.5),
        matPolymer
    ));
    flapPullTab.position.set(0, -flapFrontDropH * 0.96, L.pouchD + 0.024 * S);
    flapLidOffset.add(flapPullTab);

    mountSurfaceDecal('decal_flap_top_id', flapTop, matTopIdDecal, [L.pouchW * 0.64, L.pouchD * 0.54], {
        face: '+y', surfaceOffset: 0.0045, parent: flapLidOffset
    });

    // ---- 5. Asymmetric Side Tactical Gear Cluster (hasSideGear) ----
    if (hasSideGear) {
        // +X side: compact utility / frag sub-pouch with top snap cap
        const sidePouchW = 0.064 * S;
        const sidePouchH = 0.125 * S;
        const sidePouchD = 0.072 * S;
        const sideXPos = L.pouchW * 0.5 + sidePouchW * 0.42;

        const sideSubPouch = markNamedPart(makeMesh(
            'side_utility_subpouch',
            makeRoundedBox(sidePouchW, sidePouchH, sidePouchD, 0.012 * S, 2, 2.4),
            matCordura
        ));
        sideSubPouch.position.set(sideXPos, L.bodyCenterY - 0.022 * S, L.bodyCenterZ);
        packSwayPivot.add(sideSubPouch);

        const sideSubCap = makeMesh(
            'side_utility_cap',
            makeRoundedBox(sidePouchW + 0.008 * S, 0.026 * S, sidePouchD + 0.008 * S, 0.008 * S, 2, 2.4),
            matWebbing
        );
        sideSubCap.position.set(sideXPos, L.bodyCenterY + sidePouchH * 0.46 - 0.022 * S, L.bodyCenterZ);
        packSwayPivot.add(sideSubCap);

        const sideSubBuckle = makeMesh(
            'side_utility_buckle',
            makeRoundedBox(0.016 * S, 0.032 * S, 0.024 * S, 0.004 * S, 2, 2.3),
            matPolymer
        );
        sideSubBuckle.position.set(sideXPos + sidePouchW * 0.48, L.bodyCenterY + 0.014 * S, L.bodyCenterZ);
        packSwayPivot.add(sideSubBuckle);

        // -X side: tactical chem-light glowstick in elastic loops + metal carabiner clip
        const chemX = -L.pouchW * 0.5 - L.rChem * 1.15;
        const chemLen = 0.145 * S;
        const chemGeo = makeLatheProfile([
            [0, -chemLen * 0.5], [L.rChem, -chemLen * 0.48], [L.rChem, chemLen * 0.42],
            [L.rChem * 0.72, chemLen * 0.48], [0, chemLen * 0.5]
        ], 10);
        const chemStick = markNamedPart(makeMesh('side_chemlight_stick', chemGeo, matGlow));
        chemStick.position.set(chemX, L.bodyCenterY - 0.010 * S, L.bodyCenterZ + 0.008 * S);
        chemStick.rotation.z = 0.04;
        packSwayPivot.add(chemStick);

        for (const [eIdx, ey] of [-0.035 * S, 0.028 * S].entries()) {
            const band = makeMesh(
                `side_chemlight_loop_${eIdx + 1}`,
                makeRoundedBox(L.rChem * 2.5, 0.018 * S, L.rChem * 2.5, 0.005 * S, 2, 2.3),
                matWebbing
            );
            band.position.set(chemX + 0.005 * S, L.bodyCenterY + ey, L.bodyCenterZ + 0.008 * S);
            packSwayPivot.add(band);
        }

        const carabinerPts = [
            [0, L.rCarabiner, 0], [L.rCarabiner * 0.72, L.rCarabiner * 0.45, 0],
            [L.rCarabiner * 0.62, -L.rCarabiner * 0.85, 0], [0, -L.rCarabiner, 0],
            [-L.rCarabiner * 0.62, -L.rCarabiner * 0.85, 0], [-L.rCarabiner * 0.72, L.rCarabiner * 0.45, 0]
        ];
        const carabiner = markNamedPart(makeMesh(
            'side_carabiner_clip',
            makeTaperedTube(carabinerPts, 0.0045 * S, 16, 6, { closed: true }),
            matHardware
        ));
        carabiner.rotation.y = Math.PI * 0.5;
        carabiner.position.set(-L.pouchW * 0.5 - 0.012 * S, L.bodyCenterY + L.pouchH * 0.34, L.bodyCenterZ - 0.018 * S);
        packSwayPivot.add(carabiner);

        makeStrutBetween(
            'side_carabiner_anchor',
            [-L.pouchW * 0.5 + 0.008 * S, L.bodyCenterY + L.pouchH * 0.38, L.bodyCenterZ - 0.018 * S],
            [-L.pouchW * 0.5 - 0.012 * S, L.bodyCenterY + L.pouchH * 0.36, L.bodyCenterZ - 0.018 * S],
            0.006 * S, matWebbing, { embed: 0.008 * S, parent: packSwayPivot }
        );
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('ammo_draw', magSlideOffset, [0, L.magH * 0.52, 0], [0, 0, 0], { accepts: ['projectile'] });
    addSocket('top_stack', flapLidOffset, [0, L.lidThick + 0.006 * S, L.pouchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_molle_backplate', type: 'box', parentNode: animGroup,
        center: [0, 0, L.backClearZ],
        halfExtents: [L.backPlateW * 0.5, L.backPlateH * 0.5, L.backPlateT * 0.6],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pouch_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ],
        halfExtents: [L.pouchW * 0.52 + (hasSideGear ? 0.045 * S : 0), L.pouchH * 0.52, L.pouchD * 0.56],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_flap_lid', type: 'box', parentNode: flapLidOffset,
        center: [0, 0, L.pouchD * 0.52],
        halfExtents: [L.pouchW * 0.52, 0.03 * S, L.pouchD * 0.55],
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