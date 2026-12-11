// Asset: zippered_tactical_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted MOLLE zippered tactical utility pouch with clamshell lid, dual zipper pulls, morale patch & asymmetric side gear.

export const meta = {
    id: 'zippered_tactical_pouch',
    name: 'Zippered Tactical Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_pouch', 'molle_attachable'],
    sceneTags: ['tactical', 'pouch', 'wearable', 'military', 'molle', 'zipper', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'urban_black', 'rescue_amber'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        pouchWidthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger MOLLE Pouch', values: { colorway: 'ranger_olive', strapMode: 'tucked', pouchWidthRatio: 1.0, openAmount: 0.0, hasSideGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Urban Compact', values: { colorway: 'urban_black', strapMode: 'tucked', pouchWidthRatio: 0.85, openAmount: 0.0, hasSideGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Coyote Sling Rig', values: { colorway: 'coyote_tan', strapMode: 'worn', pouchWidthRatio: 1.25, openAmount: 0.2, hasSideGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open', values: { colorway: 'urban_black', strapMode: 'worn', pouchWidthRatio: 1.0, openAmount: 0.6, hasSideGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Open Field', values: { colorway: 'rescue_amber', strapMode: 'tucked', pouchWidthRatio: 1.15, openAmount: 0.8, hasSideGear: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'field_comms_radio', 'modular_plate_carrier', 'medical_trauma_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'urban_black', 'rescue_amber'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pouchWidthRatio = clamp(options.pouchWidthRatio, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pouchWidthRatio, openAmount, hasSideGear, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { body: '#495842', trim: '#2E3629', accent: '#6E5A3E', metal: '#3D444E', glow: '#39FF88', patchBg: '#2A3326', patchFg: '#D4A24C' },
        coyote_tan: { body: '#A6885E', trim: '#6B553A', accent: '#4C3B28', metal: '#4A4640', glow: '#FF9E2C', patchBg: '#4A3B2A', patchFg: '#FFF6E5' },
        urban_black: { body: '#343A42', trim: '#22262C', accent: '#525964', metal: '#9AA6B4', glow: '#00E5FF', patchBg: '#1D2127', patchFg: '#00E5FF' },
        rescue_amber: { body: '#C95A2B', trim: '#3A3F47', accent: '#E2A83B', metal: '#B8C4D0', glow: '#FFE14D', patchBg: '#2E333B', patchFg: '#FFE14D' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier: roleProfile.recommendedPauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const pouchW = 0.28 * S * pouchWidthRatio;
    const pouchH = 0.34 * S;
    const pouchD = 0.145 * S;
    const backPadD = 0.022 * S;
    const lidH = 0.068 * S;
    const bodyH = pouchH - lidH;
    const pivotY = pouchH * 0.36;

    const L = strictLayout({
        S,
        pouchW,
        pouchH,
        pouchD,
        backPadD,
        lidH,
        bodyH,
        pivotY,
        bodyCenterY: -pivotY - lidH * 0.5,
        bodyCenterZ: pouchD * 0.5,
        recessH: 0.062 * S,
        lidHingeY: -pivotY + bodyH * 0.5 - 0.004 * S,
        lidHingeZ: 0.014 * S,
        frontPocketW: pouchW * 0.82,
        frontPocketH: bodyH * 0.64,
        frontPocketD: 0.042 * S,
        rSnap: 0.009 * S,
        rGrommet: 0.011 * S,
        rChem: 0.012 * S,
        rPen: 0.0085 * S,
        rHandle: 0.013 * S
    });

    const matBody = makeMat('mat_cordura_body', 'primary_surface', {
        color: pal.body, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_webbing_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.03, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matAccent = makeMat('mat_leather_patch', 'cloth_accent', {
        color: pal.accent, roughness: 0.62, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPatchDecal = makeCanvasDecal('mat_morale_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.patchFg;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.setLineDash([8, 6]);
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.setLineDash([]);
        ctx.fillStyle = pal.patchFg;
        ctx.beginPath();
        ctx.moveTo(48, h * 0.62);
        ctx.lineTo(74, h * 0.34);
        ctx.lineTo(100, h * 0.62);
        ctx.lineTo(88, h * 0.62);
        ctx.lineTo(74, h * 0.47);
        ctx.lineTo(60, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-04', 114, h * 0.52, w - 134);
    }, { width: 256, height: 144, roughness: 0.78, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_cordura_body) matByName.mat_cordura_body.color.set(p.body);
        if (matByName.mat_webbing_trim) matByName.mat_webbing_trim.color.set(p.trim);
        if (matByName.mat_leather_patch) matByName.mat_leather_patch.color.set(p.accent);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_beacon_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_beacon_glow, p.glow, 1.45);
        }
    });

    // ---- Rear MOLLE Backing Panel & Attachment Straps (Anchored on animGroup at z >= 0) ----
    const backPlate = markNamedPart(makeMesh('molle_back_plate', makeRoundedBox(L.pouchW * 0.88, L.pouchH * 0.86, L.backPadD, 0.008 * S, 2, 2.3), matTrim));
    backPlate.position.set(0, 0, L.backPadD * 0.5);
    animGroup.add(backPlate);

    const snapGeo = makeLatheProfile([[0, 0], [L.rSnap, 0], [L.rSnap, 0.005 * S], [L.rSnap * 0.75, 0.007 * S], [0, 0.007 * S]], 10);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const xOff = sgn * L.pouchW * 0.24;
        const strap = makeMesh(`molle_rear_strap_${idx + 1}`, makeRoundedBox(0.036 * S, L.pouchH * 0.78, 0.012 * S, 0.004 * S, 2, 2.2), matAccent);
        strap.position.set(xOff, 0, 0.006 * S);
        animGroup.add(strap);

        for (const [bIdx, yFrac] of [-0.30, 0.30].entries()) {
            const snap = makeMesh(`molle_snap_${idx + 1}_${bIdx + 1}`, snapGeo, matMetal);
            snap.rotation.x = -Math.PI * 0.5;
            snap.position.set(xOff, L.pouchH * yFrac, 0.004 * S);
            animGroup.add(snap);
        }
    }

    if (strapMode === 'worn') {
        const slingGeo = makeTorsoConformedStrap(
            clr,
            [L.pouchW * 0.30, L.pouchH * 0.34, L.backPadD * 0.6],
            [-L.pouchW * 0.30, -L.pouchH * 0.34, L.backPadD * 0.6],
            { mode: 'cross_chest', strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: true }
        );
        const slingStrap = markNamedPart(makeMesh('tactical_sling_strap', slingGeo, matTrim));
        animGroup.add(slingStrap);

        const buckle = markNamedPart(makeMesh('sling_qr_buckle', makeRoundedBox(0.048 * S, 0.064 * S, 0.020 * S, 0.006 * S, 2, 2.3), matMetal));
        buckle.position.set(L.pouchW * 0.31, L.pouchH * 0.34, L.backPadD * 0.8);
        animGroup.add(buckle);
    }

    // ---- Main Pack Sway Pivot (Strict -4 deg X cap prevents back clip) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.pivotY, L.backPadD], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main Cordura Lower Shell
    const mainBody = markNamedPart(makeMesh('pouch_main_body', makeRoundedBox(L.pouchW, L.bodyH, L.pouchD, 0.024 * S, 3, 2.45), matBody));
    mainBody.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(mainBody);

    // Recessed Top Interior Bay (visible when clamshell lid opens)
    const interiorBay = markNamedPart(makeMesh('pouch_interior_bay', makeRecessedPanel(L.pouchW * 0.90, L.recessH, L.pouchD * 0.86, 0.016 * S, L.recessH * 0.78, 0.004 * S, { upAxis: '+y' }), matTrim));
    interiorBay.position.set(0, L.bodyCenterY + L.bodyH * 0.5 - L.recessH * 0.42, L.bodyCenterZ);
    packSwayPivot.add(interiorBay);

    // Packed Interior Field Contents (visible inside open cavity)
    const innerGauze = makeMesh('interior_med_pack', makeRoundedBox(L.pouchW * 0.34, 0.056 * S, L.pouchD * 0.44, 0.010 * S, 2, 2.3), matAccent);
    innerGauze.position.set(-L.pouchW * 0.16, L.bodyCenterY + L.bodyH * 0.5 - 0.022 * S, L.bodyCenterZ - 0.004 * S);
    const innerCell = makeMesh('interior_battery_pack', makeRoundedBox(L.pouchW * 0.26, 0.062 * S, L.pouchD * 0.38, 0.008 * S, 2, 2.2), matMetal);
    innerCell.position.set(L.pouchW * 0.18, L.bodyCenterY + L.bodyH * 0.5 - 0.019 * S, L.bodyCenterZ + 0.004 * S);
    const innerBand = makeMesh('interior_elastic_band', makeRoundedBox(L.pouchW * 0.74, 0.016 * S, 0.010 * S, 0.003 * S, 2, 2.2), matTrim);
    innerBand.position.set(0, L.bodyCenterY + L.bodyH * 0.5 - 0.020 * S, L.bodyCenterZ + L.pouchD * 0.24);
    packSwayPivot.add(innerGauze, innerCell, innerBand);

    // Main Perimeter Zipper Collar & Dual Zipper Pulls
    const mainZipTrack = markNamedPart(makeMesh('main_zipper_track', makeRoundedBox(L.pouchW * 1.015, 0.018 * S, L.pouchD * 1.015, 0.007 * S, 2, 2.3), matMetal));
    mainZipTrack.position.set(0, L.bodyCenterY + L.bodyH * 0.5 - 0.003 * S, L.bodyCenterZ);
    packSwayPivot.add(mainZipTrack);

    const zipSpread = 0.028 * S + openAmount * (L.pouchW * 0.34);
    for (const [zIdx, sgn] of [-1, 1].entries()) {
        const zx = sgn * zipSpread;
        const slider = makeMesh(`main_zip_slider_${zIdx + 1}`, makeRoundedBox(0.020 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3), matMetal);
        slider.position.set(zx, L.bodyCenterY + L.bodyH * 0.5 - 0.002 * S, L.pouchD + 0.008 * S);
        packSwayPivot.add(slider);

        const pullCord = makeMesh(`main_zip_pull_${zIdx + 1}`, makeTaperedTube([
            [zx, L.bodyCenterY + L.bodyH * 0.5 - 0.006 * S, L.pouchD + 0.014 * S],
            [zx + sgn * 0.006 * S, L.bodyCenterY + L.bodyH * 0.5 - 0.032 * S, L.pouchD + 0.024 * S],
            [zx, L.bodyCenterY + L.bodyH * 0.5 - 0.048 * S, L.pouchD + 0.018 * S]
        ], [0.004 * S, 0.007 * S, 0.005 * S], 8, 6), matAccent);
        packSwayPivot.add(pullCord);
    }

    // Front Secondary Zippered Admin Pocket + MOLLE Webbing + Morale Patch
    const frontPocket = markNamedPart(makeMesh('front_admin_pocket', makeRoundedBox(L.frontPocketW, L.frontPocketH, L.frontPocketD, 0.014 * S, 2, 2.4), matBody));
    frontPocket.position.set(0, L.bodyCenterY - L.bodyH * 0.10, L.pouchD + L.frontPocketD * 0.42);
    packSwayPivot.add(frontPocket);

    const frontZipTrack = makeMesh('front_zipper_track', makeRoundedBox(L.frontPocketW * 0.90, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.2), matMetal);
    frontZipTrack.position.set(0, L.bodyCenterY + L.frontPocketH * 0.34, L.pouchD + L.frontPocketD * 0.88);
    const frontZipSlider = makeMesh('front_zip_slider', makeRoundedBox(0.018 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.2), matMetal);
    frontZipSlider.position.set(-L.frontPocketW * 0.32, L.bodyCenterY + L.frontPocketH * 0.34, L.pouchD + L.frontPocketD * 0.96);
    const frontZipTab = makeMesh('front_zip_pull_tab', makeRoundedBox(0.014 * S, 0.032 * S, 0.008 * S, 0.003 * S, 2, 2.2), matAccent);
    frontZipTab.position.set(-L.frontPocketW * 0.32, L.bodyCenterY + L.frontPocketH * 0.34 - 0.022 * S, L.pouchD + L.frontPocketD * 1.02);
    packSwayPivot.add(frontZipTrack, frontZipSlider, frontZipTab);

    for (let row = 0; row < 3; row++) {
        const yRow = L.bodyCenterY - L.frontPocketH * 0.36 + row * 0.034 * S;
        const molleStrip = makeMesh(`front_molle_strip_${row + 1}`, makeRoundedBox(L.frontPocketW * 0.94, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2), matTrim);
        molleStrip.position.set(0, yRow, L.pouchD + L.frontPocketD * 0.92);
        packSwayPivot.add(molleStrip);
    }

    const velcroBase = markNamedPart(makeMesh('morale_velcro_pad', makeRoundedBox(L.frontPocketW * 0.62, 0.058 * S, 0.010 * S, 0.003 * S, 2, 2.2), matTrim));
    velcroBase.position.set(0, L.bodyCenterY + L.frontPocketH * 0.14, L.pouchD + L.frontPocketD * 0.94);
    packSwayPivot.add(velcroBase);
    mountSurfaceDecal('morale_patch_decal', velcroBase, matPatchDecal, [L.frontPocketW * 0.56, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Bottom Drainage Grommets & Compression Straps
    const grommetGeo = makeLatheProfile([[0, 0], [L.rGrommet, 0], [L.rGrommet, 0.006 * S], [L.rGrommet * 0.55, 0.006 * S], [0, 0.002 * S]], 10);
    for (const [gIdx, sgn] of [-1, 1].entries()) {
        const grom = makeMesh(`bottom_grommet_${gIdx + 1}`, grommetGeo, matMetal);
        grom.rotation.x = Math.PI;
        grom.position.set(sgn * L.pouchW * 0.24, L.bodyCenterY - L.bodyH * 0.5 + 0.002 * S, L.bodyCenterZ);
        packSwayPivot.add(grom);

        const compStrap = makeMesh(`bottom_comp_strap_${gIdx + 1}`, makeRoundedBox(0.022 * S, 0.010 * S, L.pouchD * 0.86, 0.003 * S, 2, 2.2), matTrim);
        compStrap.position.set(sgn * L.pouchW * 0.34, L.bodyCenterY - L.bodyH * 0.5 - 0.002 * S, L.bodyCenterZ);
        packSwayPivot.add(compStrap);
    }

    // ---- Hinged Zippered Clamshell Lid (flap_lid_pivot at upper-rear rim) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(flapLidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.54), 0, 0] });

    const lidDepthCenterZ = L.pouchD * 0.5 - L.lidHingeZ;
    const lidShell = markNamedPart(makeMesh('pouch_lid_shell', makeRoundedBox(L.pouchW * 1.01, L.lidH, L.pouchD * 1.01, 0.022 * S, 3, 2.45), matBody));
    lidShell.position.set(0, L.lidH * 0.5, lidDepthCenterZ);
    lidOpenOffset.add(lidShell);

    const lidLiner = makeMesh('pouch_lid_liner', makeRoundedBox(L.pouchW * 0.86, 0.012 * S, L.pouchD * 0.84, 0.005 * S, 2, 2.2), matTrim);
    lidLiner.position.set(0, 0.004 * S, lidDepthCenterZ);
    lidOpenOffset.add(lidLiner);

    const lidStormLip = makeMesh('lid_storm_lip', makeRoundedBox(L.pouchW * 0.94, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.3), matTrim);
    lidStormLip.position.set(0, 0.006 * S, L.pouchD - L.lidHingeZ + 0.003 * S);
    lidOpenOffset.add(lidStormLip);

    // Top Sculpted Grab Handle & Stitched Reinforcement Tabs
    const handleArch = markNamedPart(makeMesh('top_grab_handle', makeTaperedTube([
        [-L.pouchW * 0.24, L.lidH - 0.006 * S, lidDepthCenterZ],
        [-L.pouchW * 0.16, L.lidH + 0.036 * S, lidDepthCenterZ],
        [0, L.lidH + 0.044 * S, lidDepthCenterZ],
        [L.pouchW * 0.16, L.lidH + 0.036 * S, lidDepthCenterZ],
        [L.pouchW * 0.24, L.lidH - 0.006 * S, lidDepthCenterZ]
    ], [L.rHandle, L.rHandle * 1.15, L.rHandle * 1.25, L.rHandle * 1.15, L.rHandle], 14, 8, { profile: 'strap', aspect: 0.65 }), matTrim));
    lidOpenOffset.add(handleArch);

    for (const [hIdx, sgn] of [-1, 1].entries()) {
        const tab = makeMesh(`handle_anchor_tab_${hIdx + 1}`, makeRoundedBox(0.032 * S, 0.012 * S, 0.034 * S, 0.004 * S, 2, 2.2), matAccent);
        tab.position.set(sgn * L.pouchW * 0.24, L.lidH - 0.002 * S, lidDepthCenterZ);
        lidOpenOffset.add(tab);
    }

    // Localized IR/Status Beacon Pip on Top-Right Corner of Lid (<= 10% night accent)
    const beaconHousing = makeMesh('lid_beacon_housing', makeRoundedBox(0.026 * S, 0.012 * S, 0.026 * S, 0.004 * S, 2, 2.3), matMetal);
    beaconHousing.position.set(L.pouchW * 0.34, L.lidH - 0.001 * S, lidDepthCenterZ + L.pouchD * 0.20);
    const beaconPip = makeMesh('lid_beacon_pip', makeRoundedBox(0.016 * S, 0.010 * S, 0.016 * S, 0.004 * S, 2, 2.4), matGlow, false);
    beaconPip.position.set(L.pouchW * 0.34, L.lidH + 0.005 * S, lidDepthCenterZ + L.pouchD * 0.20);
    lidOpenOffset.add(beaconHousing, beaconPip);

    // ---- Asymmetric Side Tactical Gear (hasSideGear) ----
    if (hasSideGear) {
        // Local +X Side: Carabiner D-Ring + Tactical Glow Chemlight in Elastic Loops
        const xRight = L.pouchW * 0.5;
        const dLoop = makeMesh('side_carabiner_loop', makeRoundedBox(0.016 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.2), matTrim);
        dLoop.position.set(xRight + 0.004 * S, L.bodyCenterY + L.bodyH * 0.26, L.bodyCenterZ);
        const carabiner = markNamedPart(makeMesh('side_carabiner_ring', makeTaperedTube([
            [xRight + 0.010 * S, L.bodyCenterY + L.bodyH * 0.26, L.bodyCenterZ - 0.010 * S],
            [xRight + 0.024 * S, L.bodyCenterY + L.bodyH * 0.14, L.bodyCenterZ - 0.018 * S],
            [xRight + 0.022 * S, L.bodyCenterY + L.bodyH * 0.06, L.bodyCenterZ],
            [xRight + 0.024 * S, L.bodyCenterY + L.bodyH * 0.14, L.bodyCenterZ + 0.018 * S],
            [xRight + 0.010 * S, L.bodyCenterY + L.bodyH * 0.26, L.bodyCenterZ + 0.010 * S]
        ], 0.0055 * S, 12, 6), matMetal));
        packSwayPivot.add(dLoop, carabiner);

        const chemBodyGeo = makeLatheProfile([[0, -0.068 * S], [L.rChem, -0.064 * S], [L.rChem, 0.064 * S], [L.rChem * 0.72, 0.072 * S], [0, 0.072 * S]], 12);
        const chemStick = markNamedPart(makeMesh('side_tactical_chemlight', chemBodyGeo, matGlow, false));
        chemStick.position.set(xRight + 0.014 * S, L.bodyCenterY - L.bodyH * 0.14, L.bodyCenterZ + 0.018 * S);
        chemStick.rotation.z = -0.05;
        const chemCap = makeMesh('side_chemlight_cap', makeRoundedBox(L.rChem * 2.1, 0.020 * S, L.rChem * 2.1, 0.005 * S, 2, 2.3), matTrim);
        chemCap.position.set(xRight + 0.011 * S, L.bodyCenterY - L.bodyH * 0.14 + 0.066 * S, L.bodyCenterZ + 0.018 * S);
        packSwayPivot.add(chemStick, chemCap);

        for (const [cIdx, yOff] of [-0.032, 0.024].entries()) {
            const band = makeMesh(`side_chem_band_${cIdx + 1}`, makeRoundedBox(0.028 * S, 0.014 * S, 0.032 * S, 0.004 * S, 2, 2.2), matTrim);
            band.position.set(xRight + 0.008 * S, L.bodyCenterY - L.bodyH * 0.14 + yOff * S, L.bodyCenterZ + 0.018 * S);
            packSwayPivot.add(band);
        }

        // Local -X Side: Shock-Cord Criss-Cross Rig + Clipped Tactical Penlight
        const xLeft = -L.pouchW * 0.5;
        const cordA = makeMesh('side_shock_cord_a', makeTaperedTube([
            [xLeft - 0.004 * S, L.bodyCenterY + L.bodyH * 0.24, L.bodyCenterZ - 0.036 * S],
            [xLeft - 0.014 * S, L.bodyCenterY, L.bodyCenterZ],
            [xLeft - 0.004 * S, L.bodyCenterY - L.bodyH * 0.24, L.bodyCenterZ + 0.036 * S]
        ], 0.0045 * S, 10, 6), matAccent);
        const cordB = makeMesh('side_shock_cord_b', makeTaperedTube([
            [xLeft - 0.004 * S, L.bodyCenterY + L.bodyH * 0.24, L.bodyCenterZ + 0.036 * S],
            [xLeft - 0.018 * S, L.bodyCenterY, L.bodyCenterZ],
            [xLeft - 0.004 * S, L.bodyCenterY - L.bodyH * 0.24, L.bodyCenterZ - 0.036 * S]
        ], 0.0045 * S, 10, 6), matAccent);
        const cordLock = makeMesh('side_cord_lock', makeRoundedBox(0.018 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.3), matMetal);
        cordLock.position.set(xLeft - 0.016 * S, L.bodyCenterY, L.bodyCenterZ);

        const penGeo = makeLatheProfile([[0, -0.056 * S], [L.rPen, -0.052 * S], [L.rPen, 0.052 * S], [L.rPen * 0.55, 0.060 * S], [0, 0.060 * S]], 10);
        const penlight = markNamedPart(makeMesh('side_tactical_penlight', penGeo, matMetal));
        penlight.position.set(xLeft - 0.012 * S, L.bodyCenterY + 0.010 * S, L.bodyCenterZ - 0.024 * S);
        penlight.rotation.z = 0.04;
        packSwayPivot.add(cordA, cordB, cordLock, penlight);
    }

    // ---- Standard Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.bodyCenterY + L.bodyH * 0.14, L.bodyCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOpenOffset, [0, L.lidH + 0.012 * S, lidDepthCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(mainBody, { name: 'col_pouch_body', type: 'box', parentNode: packSwayPivot, pad: 0.008 * S, layer: 'equipment' });
    addAutoCollider(lidShell, { name: 'col_pouch_lid', type: 'box', parentNode: lidOpenOffset, pad: 0.006 * S, layer: 'equipment' });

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