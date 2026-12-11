// Asset: molle_magazine_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'molle_magazine_pouch',
    name: 'MOLLE Magazine Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_molle', 'openable_flap', 'ammo_storage'],
    sceneTags: ['molle', 'pouch', 'magazine', 'tactical', 'wearable', 'ammo_quiver'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_od', options: ['ranger_od', 'coyote_tan', 'night_ops'] },
        pouchSlots: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasFrontUtility: { type: 'boolean', group: 'structure', default: true },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Double Ranger Rig', values: { colorway: 'ranger_od', pouchSlots: 2, hasFrontUtility: true, fitClearance: 1.0, openAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Speed Pouch', values: { colorway: 'coyote_tan', pouchSlots: 1, hasFrontUtility: false, fitClearance: 0.9, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple Assault Shingle', values: { colorway: 'coyote_tan', pouchSlots: 3, hasFrontUtility: true, fitClearance: 1.15, openAmount: 0.35, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Open Draw', values: { colorway: 'night_ops', pouchSlots: 2, hasFrontUtility: true, fitClearance: 1.05, openAmount: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slim Triple Minimal', values: { colorway: 'night_ops', pouchSlots: 3, hasFrontUtility: false, fitClearance: 1.0, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_plate_carrier', 'molle_ifak_med_pouch', 'tactical_battle_belt', 'ballistic_combat_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'night_ops'], 'ranger_od');
    const pouchSlots = clampInt(options.pouchSlots, 1, 3, 2);
    const hasFrontUtility = options.hasFrontUtility !== undefined ? Boolean(options.hasFrontUtility) : true;
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, pouchSlots, hasFrontUtility, fitClearance, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_od: { cordura: '#4C5844', webbing: '#374031', polymer: '#2E333B', hardware: '#525964', bungee: '#2A2F27', glow: '#4CFF6B', patchBg: '#2F3829', patchInk: '#E2C285' },
        coyote_tan: { cordura: '#A88960', webbing: '#836744', polymer: '#3B3630', hardware: '#6E655A', bungee: '#5A4A36', glow: '#FF9E2C', patchBg: '#6B5235', patchInk: '#FFF6E5' },
        night_ops: { cordura: '#2D323A', webbing: '#1F2329', polymer: '#3E4652', hardware: '#8894A2', bungee: '#181B20', glow: '#00E5FF', patchBg: '#1A1E24', patchInk: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const cellW = 0.088 * S;
    const pouchW = (pouchSlots * cellW) + 0.024 * S;
    const pouchH = 0.185 * S;
    const pouchD = 0.064 * S;
    const backPlateD = 0.014 * S;
    const mountZ = Math.max(0.014 * S, (clr.mountZ || 0.012) * S * (fitClearance - 0.85 + 0.85));

    const L = strictLayout({
        S,
        pouchSlots,
        cellW,
        pouchW,
        pouchH,
        pouchD,
        backPlateD,
        mountZ,
        swayPivotY: pouchH * 0.40,
        bodyCenterY: -pouchH * 0.40,
        bodyCenterZ: pouchD * 0.5 + 0.008 * S,
        flapHingeY: pouchH * 0.10,
        flapHingeZ: 0.008 * S,
        magW: 0.064 * S,
        magH: 0.195 * S,
        magD: 0.032 * S,
        magDrawMax: 0.085 * S,
        magDrawPreview: openAmount * 0.055 * S,
        flapOpenRad: -openAmount * 1.62,
        rSnap: 0.0085 * S,
        rGrommet: 0.009 * S,
        rCord: 0.0042 * S,
        rChem: 0.0082 * S
    });

    const matCordura = makeMat('mat_cordura_primary', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_webbing_trim', 'secondary_trim', {
        color: pal.webbing, roughness: 0.72, metalness: 0.04, microKind: 'woven_basket'
    });
    const matPolymer = makeMat('mat_polymer_mag', 'secondary_trim', {
        color: pal.polymer, roughness: 0.44, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBungee = makeMat('mat_bungee_cord', 'cloth_accent', {
        color: pal.bungee, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chemlight_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const patchDecalMat = makeCanvasDecal('mat_pouch_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.strokeRect(w * 0.06, h * 0.09, w * 0.88, h * 0.82);
        ctx.fillStyle = pal.patchInk;
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`M-0${pouchSlots}`, w * 0.5, h * 0.38, w * 0.78);
        ctx.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillText('5.56 NATO', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_cordura_primary) matByName.mat_cordura_primary.color.set(p.cordura);
        if (matByName.mat_webbing_trim) matByName.mat_webbing_trim.color.set(p.webbing);
        if (matByName.mat_polymer_mag) matByName.mat_polymer_mag.color.set(p.polymer);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.hardware);
        if (matByName.mat_bungee_cord) matByName.mat_bungee_cord.color.set(p.bungee);
        if (matByName.mat_chemlight_glow) {
            matByName.mat_chemlight_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_chemlight_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_chemlight_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Rear MOLLE / PALS Mounting Harness (on animGroup, mounting face at z = 0) ----
    const backPlate = markNamedPart(makeMesh(
        'molle_back_plate',
        makeRoundedBox(L.pouchW * 0.96, L.pouchH * 0.94, L.backPlateD, 0.005 * S, 2, 2.3),
        matCordura
    ));
    backPlate.position.set(0, 0, L.backPlateD * 0.5);
    animGroup.add(backPlate);

    for (let r = 0; r < 3; r++) {
        const rowY = (1 - r) * (L.pouchH * 0.27);
        const palsRow = makeMesh(
            `back_pals_row_${r}`,
            makeRoundedBox(L.pouchW * 0.90, 0.024 * S, 0.008 * S, 0.002 * S, 2, 2.2),
            matWebbing
        );
        palsRow.position.set(0, rowY, 0.001 * S);
        animGroup.add(palsRow);
    }

    const strapCount = pouchSlots + 1;
    const snapGeo = makeLatheProfile([
        [0, 0], [L.rSnap, 0], [L.rSnap, 0.004 * S], [L.rSnap * 0.72, 0.006 * S], [0, 0.006 * S]
    ], 12);
    for (let i = 0; i < strapCount; i++) {
        const sx = strapCount === 1 ? 0 : ((i / (strapCount - 1)) - 0.5) * (L.pouchW - 0.036 * S);
        const vStrap = makeMesh(
            `back_molle_strap_${i}`,
            makeRoundedBox(0.022 * S, L.pouchH * 0.88, 0.008 * S, 0.0025 * S, 2, 2.3),
            matWebbing
        );
        vStrap.position.set(sx, -0.004 * S, -0.0045 * S);
        animGroup.add(vStrap);

        const snap = makeMesh(`back_molle_snap_${i}`, snapGeo, matHardware);
        snap.rotation.x = -Math.PI * 0.5;
        snap.position.set(sx, -L.pouchH * 0.34, -0.008 * S);
        animGroup.add(snap);
    }

    // ---- 2. Main Pouch Sway Pivot & Recessed Cavity Chassis ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.mountZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const pouchBody = markNamedPart(makeMesh(
        'pouch_main_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.011 * S, L.pouchH * 0.62, 0.006 * S, { face: '+y' }),
        matCordura
    ));
    pouchBody.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(pouchBody);

    const rimBinding = makeMesh(
        'pouch_rim_binding',
        makeRoundedBox(L.pouchW + 0.008 * S, 0.014 * S, L.pouchD + 0.008 * S, 0.004 * S, 2, 2.3),
        matWebbing
    );
    rimBinding.position.set(0, L.bodyCenterY - L.pouchH * 0.5 + 0.009 * S, L.bodyCenterZ);
    packSwayPivot.add(rimBinding);

    // Internal magazine dividers
    for (let d = 1; d < pouchSlots; d++) {
        const dx = (d - pouchSlots * 0.5) * L.cellW;
        const divider = makeMesh(
            `pouch_cell_divider_${d}`,
            makeRoundedBox(0.008 * S, L.pouchH * 0.64, L.pouchD - 0.016 * S, 0.002 * S, 1, 2.2),
            matWebbing
        );
        divider.position.set(dx, L.bodyCenterY + L.pouchH * 0.14, L.bodyCenterZ);
        packSwayPivot.add(divider);
    }

    // Bottom drainage grommets
    const grommetGeo = new THREE.TorusGeometry(L.rGrommet, L.rGrommet * 0.34, 8, 14);
    for (let s = 0; s < pouchSlots; s++) {
        const gx = (s - (pouchSlots - 1) * 0.5) * L.cellW;
        const grommet = makeMesh(`pouch_drain_grommet_${s}`, grommetGeo, matHardware);
        grommet.rotation.x = Math.PI * 0.5;
        grommet.position.set(gx, L.bodyCenterY - L.pouchH * 0.5 - 0.001 * S, L.bodyCenterZ);
        packSwayPivot.add(grommet);
    }

    // ---- 3. Front PALS Webbing Ladder & Shock-Cord Retention ----
    const frontZ = L.bodyCenterZ + L.pouchD * 0.5;
    for (let r = 0; r < 3; r++) {
        const rowY = L.bodyCenterY + (1 - r) * (L.pouchH * 0.25) - 0.008 * S;
        const fPals = makeMesh(
            `front_pals_row_${r}`,
            makeRoundedBox(L.pouchW * 0.94, 0.023 * S, 0.009 * S, 0.0025 * S, 2, 2.2),
            matWebbing
        );
        fPals.position.set(0, rowY, frontZ + 0.003 * S);
        packSwayPivot.add(fPals);
    }

    const barTackCount = pouchSlots + 1;
    for (let b = 0; b < barTackCount; b++) {
        const bx = ((b / (barTackCount - 1)) - 0.5) * (L.pouchW - 0.028 * S);
        const barTack = makeMesh(
            `front_bartack_${b}`,
            makeRoundedBox(0.008 * S, L.pouchH * 0.66, 0.008 * S, 0.002 * S, 1, 2.2),
            matBungee
        );
        barTack.position.set(bx, L.bodyCenterY - 0.008 * S, frontZ + 0.007 * S);
        packSwayPivot.add(barTack);
    }

    // Molded cord-lock + side retention bungee
    const cordLoopGeo = makeTaperedTube([
        [-L.pouchW * 0.44, L.bodyCenterY + L.pouchH * 0.16, frontZ + 0.009 * S],
        [-L.pouchW * 0.49, L.bodyCenterY - L.pouchH * 0.06, frontZ + 0.014 * S],
        [-L.pouchW * 0.44, L.bodyCenterY - L.pouchH * 0.28, frontZ + 0.009 * S]
    ], L.rCord, 10, 6);
    packSwayPivot.add(makeMesh('bungee_cord_loop_l', cordLoopGeo, matBungee));

    const cordLock = makeMesh(
        'bungee_cord_lock',
        makeRoundedBox(0.020 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.4),
        matPolymer
    );
    cordLock.position.set(-L.pouchW * 0.48, L.bodyCenterY - L.pouchH * 0.06, frontZ + 0.015 * S);
    packSwayPivot.add(cordLock);

    // ---- 4. Polymer Magazines (Primary Slot Articulated via Prismatic Slide) ----
    const primarySlotIdx = Math.floor(pouchSlots * 0.5);
    const magDrawPivot = markNamedPart(mountPivotAtLocal(
        'mag_draw_pivot',
        packSwayPivot,
        [(primarySlotIdx - (pouchSlots - 1) * 0.5) * L.cellW, L.bodyCenterY + 0.032 * S, L.bodyCenterZ],
        {
            role: 'mag_slide',
            kind: 'prismatic_slide',
            axes: ['y'],
            slideAxis: [0, 1, 0],
            limitsMeters: { y: [0, L.magDrawMax] },
            defaultOpenRatio: openAmount
        }
    ));
    const magDrawOffset = makeOffsetGroup(magDrawPivot, 'mag_draw_offset', { rot: [0, 0, 0], pos: [0, L.magDrawPreview, 0] });

    const buildMagInto = (parentNode, slotIdx, localOffset) => {
        const ox = localOffset[0];
        const oy = localOffset[1];
        const oz = localOffset[2];
        const magBody = makeMesh(
            `mag_body_${slotIdx}`,
            makeRoundedBox(L.magW, L.magH, L.magD, 0.006 * S, 2, 2.4, 0.94),
            matPolymer
        );
        magBody.position.set(ox, oy, oz);
        parentNode.add(magBody);

        const magBase = makeMesh(
            `mag_baseplate_${slotIdx}`,
            makeRoundedBox(L.magW + 0.008 * S, 0.018 * S, L.magD + 0.008 * S, 0.004 * S, 2, 2.3),
            matBungee
        );
        magBase.position.set(ox, oy + L.magH * 0.5 + 0.004 * S, oz);
        parentNode.add(magBase);

        const magRib = makeMesh(
            `mag_grip_rib_${slotIdx}`,
            makeRoundedBox(L.magW + 0.004 * S, 0.016 * S, L.magD + 0.005 * S, 0.003 * S, 2, 2.2),
            matHardware
        );
        magRib.position.set(ox, oy + L.magH * 0.30, oz);
        parentNode.add(magRib);
    };

    for (let s = 0; s < pouchSlots; s++) {
        if (s === primarySlotIdx) {
            buildMagInto(magDrawOffset, s, [0, 0, 0]);
        } else {
            const mx = (s - (pouchSlots - 1) * 0.5) * L.cellW;
            buildMagInto(packSwayPivot, s, [mx, L.bodyCenterY + 0.032 * S, L.bodyCenterZ]);
        }
    }

    // ---- 5. Articulated Top Velcro Retention Flap ----
    const flapPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.flapHingeY, L.flapHingeZ], {
        role: 'pouch_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapPivot, 'flap_lid_offset', { rot: [L.flapOpenRad, 0, 0], pos: [0, 0, 0] });

    const flapTopBridge = markNamedPart(makeMesh(
        'flap_top_bridge',
        makeRoundedBox(L.pouchW * 0.94, 0.016 * S, L.pouchD + 0.022 * S, 0.006 * S, 2, 2.5),
        matCordura
    ));
    flapTopBridge.position.set(0, 0.044 * S, L.pouchD * 0.5 + 0.004 * S);
    flapOffset.add(flapTopBridge);

    const flapRearConnector = makeMesh(
        'flap_rear_hinge_web',
        makeRoundedBox(L.pouchW * 0.88, 0.052 * S, 0.012 * S, 0.004 * S, 2, 2.3),
        matWebbing
    );
    flapRearConnector.position.set(0, 0.020 * S, 0.002 * S);
    flapOffset.add(flapRearConnector);

    const flapFrontTongue = markNamedPart(makeMesh(
        'flap_front_tongue',
        makeRoundedBox(L.pouchW * 0.90, 0.112 * S, 0.014 * S, 0.005 * S, 2, 2.4, 0.92),
        matCordura
    ));
    flapFrontTongue.position.set(0, -0.008 * S, L.pouchD + 0.016 * S);
    flapOffset.add(flapFrontTongue);

    const flapVelcro = makeMesh(
        'flap_velcro_backing',
        makeRoundedBox(L.pouchW * 0.78, 0.052 * S, 0.006 * S, 0.002 * S, 1, 2.2),
        matWebbing
    );
    flapVelcro.position.set(0, -0.026 * S, L.pouchD + 0.009 * S);
    flapOffset.add(flapVelcro);

    const flapPullTab = markNamedPart(makeMesh(
        'flap_pull_tab',
        makeRoundedBox(0.036 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.4),
        matBungee
    ));
    flapPullTab.position.set(0, -0.072 * S, L.pouchD + 0.018 * S);
    flapOffset.add(flapPullTab);

    mountSurfaceDecal(
        'flap_patch_decal',
        flapFrontTongue,
        patchDecalMat,
        [Math.min(L.pouchW * 0.68, 0.095 * S), 0.044 * S],
        { face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, 0.012 * S], conformToSurface: 'auto', parent: flapOffset }
    );

    // ---- 6. Optional Asymmetric Tactical Utility Accents ----
    if (hasFrontUtility) {
        const rightSideX = L.pouchW * 0.5 + 0.010 * S;
        const chemGeo = makeLatheProfile([
            [0, -0.058 * S], [L.rChem * 0.92, -0.058 * S], [L.rChem, -0.048 * S],
            [L.rChem, 0.048 * S], [L.rChem * 0.85, 0.058 * S], [0, 0.058 * S]
        ], 12);
        const chemLight = markNamedPart(makeMesh('side_chemlight_stick', chemGeo, matGlow, false));
        chemLight.position.set(rightSideX, L.bodyCenterY + 0.012 * S, L.bodyCenterZ + 0.004 * S);
        packSwayPivot.add(chemLight);

        const chemCap = makeMesh(
            'side_chemlight_cap',
            makeRoundedBox(0.020 * S, 0.020 * S, 0.020 * S, 0.005 * S, 2, 2.3),
            matPolymer
        );
        chemCap.position.set(rightSideX, L.bodyCenterY + 0.068 * S, L.bodyCenterZ + 0.004 * S);
        packSwayPivot.add(chemCap);

        for (let k = 0; k < 2; k++) {
            const loopY = L.bodyCenterY + (k === 0 ? 0.032 * S : -0.024 * S);
            const elasticLoop = makeMesh(
                `side_elastic_loop_${k}`,
                makeRoundedBox(0.026 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.3),
                matWebbing
            );
            elasticLoop.position.set(rightSideX - 0.006 * S, loopY, L.bodyCenterZ + 0.004 * S);
            packSwayPivot.add(elasticLoop);
        }

        // Left-side D-ring carabiner & compact multitool sleeve
        const leftSideX = -L.pouchW * 0.5 - 0.008 * S;
        const dRing = makeMesh('side_dring_clip', new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 14), matHardware);
        dRing.rotation.y = Math.PI * 0.5;
        dRing.position.set(leftSideX, L.bodyCenterY + 0.048 * S, L.bodyCenterZ);
        packSwayPivot.add(dRing);

        const dRingTab = makeMesh(
            'side_dring_web_tab',
            makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.2),
            matWebbing
        );
        dRingTab.position.set(leftSideX + 0.006 * S, L.bodyCenterY + 0.054 * S, L.bodyCenterZ);
        packSwayPivot.add(dRingTab);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('ammo_draw', packSwayPivot, [0, L.bodyCenterY + L.pouchH * 0.5 + 0.02 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['projectile', 'pickup']
    });
    addSocket('top_stack', flapOffset, [0, 0.056 * S, L.pouchD * 0.5 + 0.004 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_molle_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.backPlateD * 0.5],
        halfExtents: [L.pouchW * 0.48, L.pouchH * 0.47, L.backPlateD * 0.6],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pouch_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ],
        halfExtents: [L.pouchW * 0.52, L.pouchH * 0.54, L.pouchD * 0.62],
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