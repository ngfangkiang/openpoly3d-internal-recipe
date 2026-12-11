// Asset: tactical_chest_rig | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)
export const meta = {
    id: 'tactical_chest_rig',
    name: 'Tactical Chest Rig',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_pouch', 'tactical_storage'],
    sceneTags: ['tactical', 'chest_rig', 'military', 'wearable', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'urban_shadow', 'desert_coyote'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasCommsRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Patrol', values: { colorway: 'ranger_olive', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.0, hasCommsRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slick Minimal', values: { colorway: 'urban_shadow', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasCommsRig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Recon', values: { colorway: 'desert_coyote', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.5, hasCommsRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops HUD', values: { colorway: 'urban_shadow', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.75, hasCommsRig: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Breacher', values: { colorway: 'desert_coyote', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.25, hasCommsRig: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'nvg_flip_goggles', 'assault_carbine_rifle', 'tactical_field_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'urban_shadow', 'desert_coyote'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCommsRig = options.hasCommsRig !== undefined ? Boolean(options.hasCommsRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasCommsRig, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { cordura: '#3E5340', webbing: '#2B382D', pad: '#242A26', metal: '#555E68', trim: '#7A6345', led: '#00E5FF' },
        urban_shadow: { cordura: '#3A414A', webbing: '#262B32', pad: '#1E2228', metal: '#8C97A4', trim: '#4F5762', led: '#00E5FF' },
        desert_coyote: { cordura: '#9E825C', webbing: '#6F583B', pad: '#4B3E2E', metal: '#5C5449', trim: '#C6A97B', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const torsoHalfW = (clr.torsoHalfW || 0.21) * S;
    const rigW = Math.max(0.32 * S, torsoHalfW * 1.48);
    const rigH = 0.34 * S;
    const rigD = 0.055 * S;
    const mountZ = Math.max(0.014 * S, (clr.backClearZ || 0.015) * S);

    const L = strictLayout({
        S,
        rigW,
        rigH,
        rigD,
        mountZ,
        swayY: rigH * 0.42,
        placardCenterY: -rigH * 0.42,
        placardFrontZ: rigD * 0.5,
        wingW: 0.088 * S,
        wingH: rigH * 0.62,
        wingD: 0.036 * S,
        adminW: rigW * 0.56,
        adminH: rigH * 0.38,
        adminD: 0.044 * S,
        adminRecessD: 0.022 * S,
        adminCenterY: -rigH * 0.21,
        magW: rigW * 0.245,
        magH: rigH * 0.44,
        magD: 0.046 * S,
        magCenterY: -rigH * 0.65,
        magGap: rigW * 0.285,
        strapX: rigW * 0.37,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.24) * S,
        torsoHalfW,
        rKnob: 0.011 * S,
        rChem: 0.0085 * S,
        rAntBase: 0.0065 * S,
        rAntTip: 0.0028 * S
    });

    const matCordura = makeMat('mat_rig_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_rig_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
    });
    const matPad = makeMat('mat_rig_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_rig_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_rig_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matLed = makeMat('mat_rig_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalPatchMat = makeCanvasDecal('decal_morale_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#23282D';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.58);
        ctx.lineTo(w * 0.50, h * 0.26);
        ctx.lineTo(w * 0.74, h * 0.58);
        ctx.lineTo(w * 0.64, h * 0.58);
        ctx.lineTo(w * 0.50, h * 0.39);
        ctx.lineTo(w * 0.36, h * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E6ECEF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OPS-07', w * 0.5, h * 0.82, w * 0.78);
    }, { size: 256, roughness: 0.80, metalness: 0.02, transparent: true });

    const decalHudMat = makeCanvasDecal('decal_admin_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C4B5A';
        ctx.lineWidth = 3;
        for (let i = 1; i < 6; i++) {
            const gx = (w / 6) * i;
            const gy = (h / 6) * i;
            ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w - 16, gy); ctx.stroke();
        }
        ctx.strokeStyle = pal.led;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.led;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('TAC-NET 4.2', 28, 56, w * 0.62);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('GRID 14N-88E', 28, h - 28, w * 0.72);
    }, {
        size: 256, roughness: 0.22, metalness: 0.08, transparent: false,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_rig_cordura) matByName.mat_rig_cordura.color.set(p.cordura);
        if (matByName.mat_rig_webbing) matByName.mat_rig_webbing.color.set(p.webbing);
        if (matByName.mat_rig_pad) matByName.mat_rig_pad.color.set(p.pad);
        if (matByName.mat_rig_metal) matByName.mat_rig_metal.color.set(p.metal);
        if (matByName.mat_rig_trim) matByName.mat_rig_trim.color.set(p.trim);
        if (matByName.mat_rig_led) {
            matByName.mat_rig_led.color.set(p.led);
            setDayEmissive(matByName.mat_rig_led, p.led, 0.25);
            setNightEmissive(matByName.mat_rig_led, p.led, 1.5);
        }
        if (matByName.decal_admin_hud) {
            setDayEmissive(matByName.decal_admin_hud, p.led, 0.22);
            setNightEmissive(matByName.decal_admin_hud, p.led, 1.15);
        }
    });

    // Anchor backplate & quick-release harness clips on animGroup (stationary host mount at z >= 0)
    const anchorPlate = markNamedPart(makeMesh(
        'rig_mount_anchor_plate',
        makeRoundedBox(L.rigW * 0.86, L.rigH * 0.84, 0.022 * S, 0.008 * S, 2, 2.3),
        matPad
    ));
    anchorPlate.position.set(0, 0, L.mountZ);
    animGroup.add(anchorPlate);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = sgn < 0 ? 'l' : 'r';
        const padStrip = makeMesh(
            `rig_mesh_cushion_${sideTag}`,
            makeRoundedBox(L.rigW * 0.30, L.rigH * 0.72, 0.014 * S, 0.005 * S, 2, 2.2),
            matWebbing
        );
        padStrip.position.set(sgn * L.rigW * 0.24, 0, L.mountZ - 0.007 * S);
        animGroup.add(padStrip);

        const buckleUpper = markNamedPart(makeMesh(
            `strap_buckle_top_${sideTag}`,
            makeRoundedBox(0.044 * S, 0.052 * S, 0.024 * S, 0.007 * S, 2, 2.4),
            matMetal
        ));
        buckleUpper.position.set(sgn * L.strapX, L.swayY + 0.012 * S, L.mountZ + 0.018 * S);
        animGroup.add(buckleUpper);

        const buckleLatch = makeMesh(
            `strap_buckle_latch_${sideTag}`,
            makeRoundedBox(0.050 * S, 0.016 * S, 0.028 * S, 0.004 * S, 2, 2.2),
            matWebbing
        );
        buckleLatch.position.set(sgn * L.strapX, L.swayY + 0.016 * S, L.mountZ + 0.020 * S);
        animGroup.add(buckleLatch);

        const sideLoop = makeMesh(
            `waist_buckle_${sideTag}`,
            makeRoundedBox(0.030 * S, 0.042 * S, 0.022 * S, 0.006 * S, 2, 2.4),
            matMetal
        );
        sideLoop.position.set(sgn * (L.rigW * 0.50 + 0.016 * S), -L.rigH * 0.14, L.mountZ + 0.010 * S);
        animGroup.add(sideLoop);

        if (strapMode === 'worn') {
            const shoulderGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.strapX, L.swayY + 0.018 * S, L.mountZ + 0.008 * S],
                [sgn * (L.rigW * 0.44), -L.rigH * 0.26, L.mountZ + 0.006 * S],
                { mode: 'over_shoulder', strapWidth: 0.042 * S, strapThick: 0.012 * S, clearance: 0.014 * S, zeroOrigin: false }
            );
            const shoulderStrap = markNamedPart(makeMesh(`harness_shoulder_strap_${sideTag}`, shoulderGeo, matWebbing));
            animGroup.add(shoulderStrap);

            if (idx === 0) {
                const crossGeo = makeTorsoConformedStrap(
                    clr,
                    [-L.rigW * 0.44, -L.rigH * 0.14, L.mountZ + 0.006 * S],
                    [L.rigW * 0.44, -L.rigH * 0.14, L.mountZ + 0.006 * S],
                    { mode: 'cross_chest', strapWidth: 0.036 * S, strapThick: 0.010 * S, clearance: 0.014 * S, zeroOrigin: false }
                );
                const waistStrap = markNamedPart(makeMesh('harness_waist_cinch', crossGeo, matWebbing));
                animGroup.add(waistStrap);
            }
        }
    }

    // Top drag handle bar on anchor plate for back/top-down detail
    const dragHandle = makeMesh(
        'rig_top_drag_handle',
        makeTaperedTube([
            [-0.055 * S, L.swayY - 0.005 * S, L.mountZ + 0.004 * S],
            [-0.040 * S, L.swayY + 0.028 * S, L.mountZ + 0.008 * S],
            [0.040 * S, L.swayY + 0.028 * S, L.mountZ + 0.008 * S],
            [0.055 * S, L.swayY - 0.005 * S, L.mountZ + 0.004 * S]
        ], [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S], 12, 8, { profile: 'strap', aspect: 1.6, normalHint: [0, 0, 1] }),
        matWebbing
    );
    animGroup.add(dragHandle);

    // Primary dynamic pack_sway_pivot (strict -4 deg X cap prevents torso penetration)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountZ + 0.012 * S], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main contoured chest placard
    const placardMesh = markNamedPart(makeMesh(
        'rig_main_placard',
        makeRoundedBox(L.rigW, L.rigH, L.rigD, 0.014 * S, { segments: 2, smoothness: 2.4, taper: 0.92 }),
        matCordura
    ));
    placardMesh.position.set(0, L.placardCenterY, L.rigD * 0.5);
    packSwayPivot.add(placardMesh);

    // Sculpted upper bib reinforcement collar
    const upperBib = makeMesh(
        'rig_upper_bib',
        makeRoundedBox(L.rigW * 0.72, L.rigH * 0.24, 0.018 * S, 0.007 * S, 2, 2.3),
        matTrim
    );
    upperBib.position.set(0, L.placardCenterY + L.rigH * 0.36, L.placardFrontZ + 0.004 * S);
    packSwayPivot.add(upperBib);

    // Angled side cummerbund wings (wrap gently toward -Z)
    for (const sgn of [-1, 1]) {
        const sideTag = sgn < 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(
            `rig_side_wing_${sideTag}`,
            makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.010 * S, 2, 2.3),
            matCordura
        ));
        wing.position.set(sgn * (L.rigW * 0.5 + L.wingW * 0.34), L.placardCenterY - 0.025 * S, L.rigD * 0.38);
        wing.rotation.y = -sgn * 0.24;
        packSwayPivot.add(wing);

        for (let r = 0; r < 2; r++) {
            const wingMolle = makeMesh(
                `wing_molle_${sideTag}_${r + 1}`,
                makeRoundedBox(L.wingW * 0.84, 0.018 * S, 0.009 * S, 0.003 * S, 2, 2.2),
                matWebbing
            );
            wingMolle.position.set(
                sgn * (L.rigW * 0.5 + L.wingW * 0.35),
                L.placardCenterY - 0.060 * S + r * 0.044 * S,
                L.rigD * 0.38 + L.wingD * 0.5 + 0.004 * S
            );
            wingMolle.rotation.y = -sgn * 0.24;
            packSwayPivot.add(wingMolle);
        }
    }

    // Horizontal MOLLE webbing rows across main placard front (stepped proud by +0.007*S)
    for (let row = 0; row < 3; row++) {
        const rowY = L.placardCenterY - L.rigH * 0.28 + row * 0.056 * S;
        const molleStrip = makeMesh(
            `placard_molle_row_${row + 1}`,
            makeRoundedBox(L.rigW * 0.90, 0.017 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matWebbing
        );
        molleStrip.position.set(0, rowY, L.placardFrontZ + 0.005 * S);
        packSwayPivot.add(molleStrip);
    }

    // Upper recessed Admin Utility Bay + HUD display inside recess
    const adminBay = markNamedPart(makeMesh(
        'admin_pouch_bay',
        makeRecessedPanel(L.adminW, L.adminH, L.adminD, 0.014 * S, L.adminRecessD, 0.005 * S, { face: '+z' }),
        matCordura
    ));
    adminBay.position.set(0, L.adminCenterY, L.placardFrontZ + L.adminD * 0.42);
    packSwayPivot.add(adminBay);

    mountSurfaceDecal('decal_admin_hud', adminBay, decalHudMat, [L.adminW * 0.72, L.adminH * 0.66], {
        face: '+z', insideRecess: true, recessDepth: L.adminRecessD, surfaceOffset: 0.0045
    });

    // Hinged Admin Flap Lid (pivot at upper-rear rim of admin bay, opens upward via -X)
    const flapHingeY = L.adminCenterY + L.adminH * 0.5 - 0.004 * S;
    const flapHingeZ = L.placardFrontZ + L.adminD * 0.88;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, flapHingeY, flapHingeZ], {
        role: 'pouch_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', [-openAmount * 1.65, 0, 0]);

    const flapOuter = markNamedPart(makeMesh(
        'admin_flap_lid',
        makeRoundedBox(L.adminW * 1.02, L.adminH * 0.96, 0.016 * S, 0.006 * S, 2, 2.4),
        matCordura
    ));
    flapOuter.position.set(0, -L.adminH * 0.48, 0.008 * S);
    flapLidOffset.add(flapOuter);

    const flapPullTab = makeMesh(
        'admin_flap_pull_tab',
        makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3),
        matTrim
    );
    flapPullTab.position.set(0, -L.adminH * 0.96, 0.012 * S);
    flapLidOffset.add(flapPullTab);

    mountSurfaceDecal('decal_morale_patch', flapOuter, decalPatchMat, [L.adminW * 0.58, L.adminH * 0.52], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3-Cell Modular Magazine Shingle across lower placard
    for (const [mIdx, xOff] of [-L.magGap, 0, L.magGap].entries()) {
        const magPouch = markNamedPart(makeMesh(
            `mag_pouch_${mIdx + 1}`,
            makeRoundedBox(L.magW, L.magH, L.magD, 0.010 * S, { segments: 2, smoothness: 2.3, taper: 0.95 }),
            matCordura
        ));
        magPouch.position.set(xOff, L.magCenterY, L.placardFrontZ + L.magD * 0.42);
        packSwayPivot.add(magPouch);

        const pouchBand = makeMesh(
            `mag_pouch_band_${mIdx + 1}`,
            makeRoundedBox(L.magW * 1.05, 0.022 * S, L.magD * 1.04, 0.005 * S, 2, 2.2),
            matWebbing
        );
        pouchBand.position.set(xOff, L.magCenterY + 0.008 * S, L.placardFrontZ + L.magD * 0.43);
        packSwayPivot.add(pouchBand);

        const bungeeCord = makeMesh(
            `mag_bungee_${mIdx + 1}`,
            makeTaperedTube([
                [xOff - L.magW * 0.24, L.magCenterY + L.magH * 0.34, L.placardFrontZ + L.magD * 0.84],
                [xOff, L.magCenterY + L.magH * 0.64, L.placardFrontZ + L.magD * 0.56],
                [xOff + L.magW * 0.24, L.magCenterY + L.magH * 0.34, L.placardFrontZ + L.magD * 0.84]
            ], [0.0042 * S, 0.0046 * S, 0.0042 * S], 10, 6),
            matTrim
        );
        packSwayPivot.add(bungeeCord);

        if (mIdx === 1) {
            const magDrawPivot = markNamedPart(mountPivotAtLocal('mag_draw_pivot', packSwayPivot, [xOff, L.magCenterY + L.magH * 0.42, L.placardFrontZ + L.magD * 0.42], {
                role: 'ammo_draw',
                kind: 'prismatic_slide',
                axes: ['y'],
                limitsMeters: { y: [0, 0.09 * S] },
                defaultOpenRatio: 0
            }));
            const magTop = markNamedPart(makeMesh(
                'mag_insert_center',
                makeRoundedBox(L.magW * 0.72, 0.056 * S, L.magD * 0.64, 0.007 * S, 2, 2.2),
                matMetal
            ));
            magTop.position.set(0, 0.012 * S, 0);
            magDrawPivot.add(magTop);
        } else {
            const magCap = makeMesh(
                `mag_insert_${mIdx + 1}`,
                makeRoundedBox(L.magW * 0.72, 0.044 * S, L.magD * 0.64, 0.007 * S, 2, 2.2),
                matMetal
            );
            magCap.position.set(xOff, L.magCenterY + L.magH * 0.50, L.placardFrontZ + L.magD * 0.42);
            packSwayPivot.add(magCap);
        }
    }

    // Asymmetric Hero Tactical Comms & Utility Cluster (toggled by hasCommsRig)
    if (hasCommsRig) {
        // Right wing (-X): PRC Tactical Comms Radio + whip antenna + LED + PTT knob
        const radioX = -(L.rigW * 0.5 + L.wingW * 0.34);
        const radioY = L.placardCenterY + 0.025 * S;
        const radioZ = L.rigD * 0.38 + L.wingD * 0.55;

        const radioBody = markNamedPart(makeMesh(
            'comms_radio_body',
            makeRoundedBox(0.054 * S, 0.118 * S, 0.036 * S, 0.009 * S, 2, 2.4),
            matMetal
        ));
        radioBody.position.set(radioX, radioY, radioZ);
        radioBody.rotation.y = 0.24;
        packSwayPivot.add(radioBody);

        const radioHolster = makeMesh(
            'comms_radio_holster',
            makeRoundedBox(0.062 * S, 0.066 * S, 0.042 * S, 0.008 * S, 2, 2.3),
            matWebbing
        );
        radioHolster.position.set(radioX, radioY - 0.026 * S, radioZ);
        radioHolster.rotation.y = 0.24;
        packSwayPivot.add(radioHolster);

        const radioKnob = makeMesh(
            'comms_radio_knob',
            makeLatheProfile([
                [0, 0], [L.rKnob, 0], [L.rKnob, 0.016 * S], [L.rKnob * 0.75, 0.019 * S], [0, 0.019 * S]
            ], 10),
            matWebbing
        );
        radioKnob.position.set(radioX + 0.012 * S, radioY + 0.056 * S, radioZ);
        packSwayPivot.add(radioKnob);

        const radioLed = makeMesh(
            'comms_radio_led',
            makeRoundedBox(0.014 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matLed,
            false
        );
        radioLed.position.set(radioX - 0.010 * S, radioY + 0.038 * S, radioZ + 0.018 * S);
        radioLed.rotation.y = 0.24;
        packSwayPivot.add(radioLed);

        const antennaGeo = makeTaperedTube([
            [radioX - 0.012 * S, radioY + 0.052 * S, radioZ - 0.002 * S],
            [radioX - 0.022 * S, radioY + 0.145 * S, radioZ - 0.012 * S],
            [radioX - 0.036 * S, radioY + 0.235 * S, radioZ - 0.024 * S]
        ], [L.rAntBase, L.rAntBase * 0.65, L.rAntTip], 12, 8);
        const antennaMesh = markNamedPart(makeMesh('comms_whip_antenna', antennaGeo, matWebbing));
        packSwayPivot.add(antennaMesh);

        // Left wing (+X): IFAK Utility Pouch + Glowing Tactical Chem-Light + Carabiner
        const utilX = L.rigW * 0.5 + L.wingW * 0.34;
        const utilY = L.placardCenterY - 0.010 * S;
        const utilZ = L.rigD * 0.38 + L.wingD * 0.55;

        const ifakPouch = markNamedPart(makeMesh(
            'ifak_med_pouch',
            makeRoundedBox(0.068 * S, 0.096 * S, 0.044 * S, 0.012 * S, 2, 2.4),
            matTrim
        ));
        ifakPouch.position.set(utilX, utilY, utilZ);
        ifakPouch.rotation.y = -0.24;
        packSwayPivot.add(ifakPouch);

        const chemLight = markNamedPart(makeMesh(
            'tactical_chemlight',
            makeLatheProfile([
                [0, -0.042 * S], [L.rChem, -0.042 * S], [L.rChem, 0.042 * S], [L.rChem * 0.6, 0.048 * S], [0, 0.048 * S]
            ], 10),
            matLed,
            false
        ));
        chemLight.position.set(utilX - 0.034 * S, utilY + 0.012 * S, utilZ + 0.022 * S);
        chemLight.rotation.z = 0.12;
        packSwayPivot.add(chemLight);

        const chemClip = makeMesh(
            'chemlight_elastic_loop',
            makeRoundedBox(0.024 * S, 0.016 * S, 0.022 * S, 0.004 * S, 2, 2.2),
            matWebbing
        );
        chemClip.position.set(utilX - 0.034 * S, utilY - 0.008 * S, utilZ + 0.018 * S);
        packSwayPivot.add(chemClip);

        const carabiner = makeStrutBetween(
            'tactical_carabiner',
            [utilX + 0.018 * S, utilY + 0.046 * S, utilZ + 0.012 * S],
            [utilX + 0.024 * S, utilY + 0.088 * S, utilZ + 0.004 * S],
            [0.006 * S, 0.006 * S],
            matMetal,
            { parent: packSwayPivot }
        );
        carabiner.userData.partRole = 'hardware';
    }

    // Standard Sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.adminCenterY, L.placardFrontZ + L.adminD * 0.55], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('slot_1', packSwayPivot, [L.rigW * 0.5 + L.wingW * 0.34, L.placardCenterY + 0.055 * S, L.rigD * 0.72], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket('top_stack', flapLidOffset, [0, -L.adminH * 0.48, 0.022 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    // Analytical Colliders (1-6 limit)
    addCollider({
        name: 'col_rig_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.placardCenterY, L.rigD * 0.85],
        halfExtents: [L.rigW * 0.64, L.rigH * 0.54, L.rigD * 1.15],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_admin_flap',
        type: 'box',
        parentNode: flapLidOffset,
        center: [0, -L.adminH * 0.48, 0.008 * S],
        halfExtents: [L.adminW * 0.52, L.adminH * 0.48, 0.012 * S],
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