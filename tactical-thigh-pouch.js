// Asset: tactical_thigh_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Modular drop-leg tactical thigh pouch with hinged top flap, PALS webbing, thigh straps, and chem-light beacon.

export const meta = {
    id: 'tactical_thigh_pouch',
    name: 'Tactical Thigh Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_thigh', 'openable_flap', 'modular_molle'],
    sceneTags: ['tactical', 'pouch', 'thigh_rig', 'wearable', 'scifi_trooper', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'night_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSideMagPouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Drop-Leg', values: { colorway: 'ranger_olive', strapMode: 'worn', fitClearance: 1.0, openAmount: 0.0, hasSideMagPouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact MOLLE', values: { colorway: 'coyote_tan', strapMode: 'tucked', fitClearance: 0.95, openAmount: 0.0, hasSideMagPouch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Patrol Rig', values: { colorway: 'coyote_tan', strapMode: 'worn', fitClearance: 1.15, openAmount: 0.2, hasSideMagPouch: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Open', values: { colorway: 'night_ops', strapMode: 'worn', fitClearance: 1.05, openAmount: 0.6, hasSideMagPouch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tucked Utility Open', values: { colorway: 'night_ops', strapMode: 'tucked', fitClearance: 1.1, openAmount: 0.8, hasSideMagPouch: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_nvg_goggles', 'tactical_chest_rig', 'tactical_utility_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'night_ops'], 'ranger_olive');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideMagPouch = options.hasSideMagPouch !== undefined ? Boolean(options.hasSideMagPouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, fitClearance, openAmount, hasSideMagPouch, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { primary: '#495A42', webbing: '#333D2E', rubber: '#2C3138', hardware: '#B8C4D0', med: '#C93B4B', core: '#00E5FF', patchBg: '#2A3327', patchFg: '#D4A24C' },
        coyote_tan: { primary: '#9C825E', webbing: '#6E5A3E', rubber: '#3A352E', hardware: '#D4A24C', med: '#C93B4B', core: '#FF9E2C', patchBg: '#4A3C2A', patchFg: '#FFF6E5' },
        night_ops: { primary: '#343A44', webbing: '#232830', rubber: '#1C2026', hardware: '#8A96A6', med: '#C93B4B', core: '#00E5FF', patchBg: '#1A1E26', patchFg: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const L = strictLayout({
        S,
        plateW: 0.195 * S,
        plateH: 0.255 * S,
        plateD: 0.018 * S,
        pouchW: 0.155 * S,
        pouchH: 0.180 * S,
        pouchD: 0.088 * S,
        swayY: 0.095 * S,
        swayZ: 0.018 * S,
        pouchCenterY: -0.095 * S,
        pouchCenterZ: 0.044 * S,
        lidHingeY: -0.005 * S,
        lidHingeZ: 0.008 * S,
        flapThick: 0.016 * S,
        flapSkirtH: 0.072 * S,
        rThigh: Math.max(0.085 * S, (clr.torsoHalfW || 0.14) * 0.62 * S) * fitClearance,
        rGrommet: 0.010 * S,
        rBeacon: 0.011 * S,
        openRad: openAmount * (92 * Math.PI / 180)
    });

    const matCordura = makeMat('mat_pouch_cordura', 'primary_surface', {
        color: pal.primary, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_pouch_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.74, metalness: 0.04, microKind: 'woven_basket'
    });
    const matRubber = makeMat('mat_pouch_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.56, metalness: 0.04, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_pouch_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMedAccent = makeMat('mat_med_accent', 'cloth_accent', {
        color: pal.med, roughness: 0.44, metalness: 0.06
    });
    const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_morale_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchFg;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.78, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = pal.patchFg;
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-04', w * 0.5, h * 0.78, w * 0.76);
    }, { width: 256, height: 160, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_pouch_cordura) matByName.mat_pouch_cordura.color.set(p.primary);
        if (matByName.mat_pouch_webbing) matByName.mat_pouch_webbing.color.set(p.webbing);
        if (matByName.mat_pouch_rubber) matByName.mat_pouch_rubber.color.set(p.rubber);
        if (matByName.mat_pouch_hardware) matByName.mat_pouch_hardware.color.set(p.hardware);
        if (matByName.mat_med_accent) matByName.mat_med_accent.color.set(p.med);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.core);
            setDayEmissive(matByName.mat_beacon_core, p.core, 0.18);
            setNightEmissive(matByName.mat_beacon_core, p.core, 1.5);
        }
    });

    // 1. Stationary Drop-Leg Backplate & Harness on animGroup (mounting face z = 0)
    const backPlate = markNamedPart(makeMesh('drop_leg_plate', makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, 2.5), matWebbing));
    backPlate.position.set(0, 0, L.plateD * 0.5);
    animGroup.add(backPlate);

    const rearPad = makeMesh('rear_breathable_pad', makeRoundedBox(L.plateW * 0.86, L.plateH * 0.88, 0.012 * S, 0.010 * S, 2, 2.4), matRubber);
    rearPad.position.set(0, 0, 0.002 * S);
    animGroup.add(rearPad);

    for (let i = 0; i < 3; i++) {
        const wy = (-0.068 + i * 0.068) * S;
        const backWeb = makeMesh(`back_molle_strip_${i + 1}`, makeRoundedBox(L.plateW * 0.92, 0.024 * S, 0.008 * S, 0.003 * S, 2, 2.3), matCordura);
        backWeb.position.set(0, wy, -0.003 * S);
        animGroup.add(backWeb);
    }

    if (strapMode === 'worn') {
        const strapYs = [0.062 * S, -0.062 * S];
        for (const [idx, sy] of strapYs.entries()) {
            const pts = [];
            const segs = 12;
            for (let k = 0; k <= segs; k++) {
                const ang = (k / segs) * Math.PI * 2;
                const px = Math.sin(ang) * L.rThigh;
                const pz = -L.rThigh + Math.cos(ang) * L.rThigh + 0.006 * S;
                pts.push([px, sy, pz]);
            }
            const strapMesh = markNamedPart(makeMesh(
                `thigh_wrap_strap_${idx + 1}`,
                makeTaperedTube(pts, 0.018 * S, 24, 8, { profile: 'strap', aspect: 0.24, closed: true, normalHint: [0, 1, 0] }),
                matWebbing
            ));
            animGroup.add(strapMesh);

            const buckleBody = makeMesh(`thigh_buckle_${idx + 1}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), matRubber);
            buckleBody.position.set(-L.rThigh * 0.86, sy, -L.rThigh * 0.48);
            buckleBody.rotation.y = Math.PI * 0.34;
            animGroup.add(buckleBody);

            const buckleClip = makeMesh(`thigh_buckle_pin_${idx + 1}`, makeRoundedBox(0.012 * S, 0.040 * S, 0.018 * S, 0.003 * S, 2, 2.3), matHardware);
            buckleClip.position.set(-L.rThigh * 0.86, sy, -L.rThigh * 0.48);
            buckleClip.rotation.y = Math.PI * 0.34;
            animGroup.add(buckleClip);
        }

        const hangerStrap = markNamedPart(makeMesh('belt_hanger_strap', makeRoundedBox(0.042 * S, 0.105 * S, 0.010 * S, 0.004 * S, 2, 2.3), matWebbing));
        hangerStrap.position.set(0, L.plateH * 0.5 + 0.042 * S, 0.004 * S);
        animGroup.add(hangerStrap);

        const hangerSwivel = makeMesh('belt_hanger_buckle', makeRoundedBox(0.054 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.4), matRubber);
        hangerSwivel.position.set(0, L.plateH * 0.5 + 0.022 * S, 0.006 * S);
        animGroup.add(hangerSwivel);

        const beltLoop = makeMesh('belt_loop_cuff', makeRoundedBox(0.056 * S, 0.034 * S, 0.026 * S, 0.008 * S, 2, 2.4), matCordura);
        beltLoop.position.set(0, L.plateH * 0.5 + 0.095 * S, 0.002 * S);
        animGroup.add(beltLoop);

        const beltRivet = makeMesh('belt_hanger_rivet', makeLatheProfile([[0, -0.008 * S], [0.009 * S, -0.008 * S], [0.009 * S, 0.008 * S], [0, 0.008 * S]], 10), matHardware);
        beltRivet.rotation.x = Math.PI * 0.5;
        beltRivet.position.set(0, L.plateH * 0.5 + 0.022 * S, 0.010 * S);
        animGroup.add(beltRivet);
    } else {
        for (const [idx, sx] of [-0.048 * S, 0.048 * S].entries()) {
            const clip = markNamedPart(makeMesh(`molle_malice_clip_${idx + 1}`, makeRoundedBox(0.024 * S, 0.165 * S, 0.012 * S, 0.004 * S, 2, 2.3), matRubber));
            clip.position.set(sx, 0, -0.008 * S);
            animGroup.add(clip);

            const lockTab = makeMesh(`molle_clip_lock_${idx + 1}`, makeRoundedBox(0.028 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.3), matHardware);
            lockTab.position.set(sx, -0.072 * S, -0.008 * S);
            animGroup.add(lockTab);
        }
        const stowedTab = makeMesh('stowed_hanger_tab', makeRoundedBox(0.046 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4), matWebbing);
        stowedTab.position.set(0, L.plateH * 0.5 + 0.006 * S, 0.006 * S);
        animGroup.add(stowedTab);
    }

    // 2. Articulated Pouch Sway Root (pack_sway_pivot)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const pouchShell = markNamedPart(makeMesh(
        'pouch_main_shell',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, L.pouchH * 0.52, 0.012 * S, { upAxis: '+y' }),
        matCordura
    ));
    pouchShell.position.set(0, L.pouchCenterY, L.pouchCenterZ);
    packSwayPivot.add(pouchShell);

    const frontFaceZ = L.pouchCenterZ + L.pouchD * 0.5;
    const frontOrganizer = markNamedPart(makeMesh('pouch_front_panel', makeRoundedBox(L.pouchW * 0.86, L.pouchH * 0.62, 0.014 * S, 0.005 * S, 2, 2.4), matWebbing));
    frontOrganizer.position.set(0, L.pouchCenterY - 0.022 * S, frontFaceZ + 0.004 * S);
    packSwayPivot.add(frontOrganizer);

    for (let i = 0; i < 2; i++) {
        const my = L.pouchCenterY - 0.056 * S + i * 0.036 * S;
        const molleBar = makeMesh(`front_molle_loop_${i + 1}`, makeRoundedBox(L.pouchW * 0.88, 0.018 * S, 0.009 * S, 0.003 * S, 2, 2.3), matCordura);
        molleBar.position.set(0, my, frontFaceZ + 0.012 * S);
        packSwayPivot.add(molleBar);
    }

    const velcroPad = makeMesh('velcro_patch_pad', makeRoundedBox(0.088 * S, 0.054 * S, 0.008 * S, 0.003 * S, 2, 2.3), matRubber);
    velcroPad.position.set(0, L.pouchCenterY + 0.008 * S, frontFaceZ + 0.012 * S);
    packSwayPivot.add(velcroPad);

    mountSurfaceDecal('morale_patch_graphic', velcroPad, matPatchDecal, [0.078 * S, 0.046 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const buckleFemale = markNamedPart(makeMesh('front_buckle_receptacle', makeRoundedBox(0.044 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4), matRubber));
    buckleFemale.position.set(0, L.pouchCenterY - 0.036 * S, frontFaceZ + 0.016 * S);
    packSwayPivot.add(buckleFemale);

    for (const [idx, sx] of [-1, 1].entries()) {
        const cornerGuard = makeMesh(`pouch_corner_bumper_${idx === 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, 0.030 * S, 0.030 * S, 0.008 * S, 2, 2.4), matRubber);
        cornerGuard.position.set(sx * (L.pouchW * 0.44), L.pouchCenterY - L.pouchH * 0.44, L.pouchCenterZ + L.pouchD * 0.36);
        packSwayPivot.add(cornerGuard);
    }

    const drainGrommet = makeMesh('bottom_drain_grommet', makeLatheProfile([
        [0, -0.006 * S], [L.rGrommet, -0.006 * S], [L.rGrommet * 1.15, 0], [L.rGrommet, 0.006 * S], [0, 0.006 * S]
    ], 12), matHardware);
    drainGrommet.position.set(0, L.pouchCenterY - L.pouchH * 0.5 - 0.001 * S, L.pouchCenterZ);
    packSwayPivot.add(drainGrommet);

    const bungeeBottom = makeMesh('bottom_shock_cord', makeTaperedTube([
        [-0.048 * S, L.pouchCenterY - L.pouchH * 0.46, L.pouchCenterZ],
        [-0.025 * S, L.pouchCenterY - L.pouchH * 0.56, L.pouchCenterZ + 0.006 * S],
        [0.025 * S, L.pouchCenterY - L.pouchH * 0.56, L.pouchCenterZ + 0.006 * S],
        [0.048 * S, L.pouchCenterY - L.pouchH * 0.46, L.pouchCenterZ]
    ], 0.0045 * S, 12, 6), matRubber);
    packSwayPivot.add(bungeeBottom);

    // Interior Cavity Contents (visible when flap opens)
    const medPack = markNamedPart(makeMesh('interior_med_kit', makeRoundedBox(0.056 * S, 0.095 * S, 0.044 * S, 0.008 * S, 2, 2.4), matMedAccent));
    medPack.position.set(-0.028 * S, L.pouchCenterY + 0.032 * S, L.pouchCenterZ);
    packSwayPivot.add(medPack);

    const medCrossH = makeMesh('interior_med_cross_h', makeRoundedBox(0.024 * S, 0.008 * S, 0.006 * S, 0.002 * S, 2, 2.2), matHardware);
    medCrossH.position.set(-0.028 * S, L.pouchCenterY + 0.080 * S, L.pouchCenterZ);
    const medCrossV = makeMesh('interior_med_cross_v', makeRoundedBox(0.008 * S, 0.008 * S, 0.024 * S, 0.002 * S, 2, 2.2), matHardware);
    medCrossV.position.set(-0.028 * S, L.pouchCenterY + 0.080 * S, L.pouchCenterZ);
    packSwayPivot.add(medCrossH, medCrossV);

    const dataSlate = markNamedPart(makeMesh('interior_field_slate', makeRoundedBox(0.048 * S, 0.102 * S, 0.024 * S, 0.005 * S, 2, 2.4), matRubber));
    dataSlate.position.set(0.032 * S, L.pouchCenterY + 0.035 * S, L.pouchCenterZ - 0.004 * S);
    dataSlate.rotation.z = -0.05;
    packSwayPivot.add(dataSlate);

    // 3. Articulated Top Flap (lid_pivot -> lid_open_offset, zeroed rest pose)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

    const flapTop = markNamedPart(makeMesh('flap_top_cover', makeRoundedBox(L.pouchW + 0.012 * S, L.flapThick, L.pouchD + 0.016 * S, 0.007 * S, 2, 2.5), matCordura));
    flapTop.position.set(0, L.flapThick * 0.5, L.pouchD * 0.5 - 0.002 * S);
    lidOpenOffset.add(flapTop);

    const flapAdminPocket = makeMesh('flap_top_admin_pocket', makeRoundedBox(L.pouchW * 0.78, 0.010 * S, L.pouchD * 0.62, 0.004 * S, 2, 2.4), matWebbing);
    flapAdminPocket.position.set(0, L.flapThick + 0.003 * S, L.pouchD * 0.44);
    lidOpenOffset.add(flapAdminPocket);

    const flapZipPull = makeMesh('flap_zipper_pull', makeRoundedBox(0.018 * S, 0.007 * S, 0.012 * S, 0.002 * S, 2, 2.2), matHardware);
    flapZipPull.position.set(L.pouchW * 0.36, L.flapThick + 0.006 * S, L.pouchD * 0.44);
    lidOpenOffset.add(flapZipPull);

    const flapSkirt = markNamedPart(makeMesh('flap_front_skirt', makeRoundedBox(L.pouchW + 0.010 * S, L.flapSkirtH, 0.016 * S, 0.006 * S, 2, 2.4), matCordura));
    flapSkirt.position.set(0, -L.flapSkirtH * 0.44, L.pouchD + 0.002 * S);
    lidOpenOffset.add(flapSkirt);

    const flapStrap = makeMesh('flap_buckle_strap', makeRoundedBox(0.032 * S, L.flapSkirtH * 0.92, 0.010 * S, 0.003 * S, 2, 2.3), matWebbing);
    flapStrap.position.set(0, -L.flapSkirtH * 0.48, L.pouchD + 0.010 * S);
    lidOpenOffset.add(flapStrap);

    const buckleMale = markNamedPart(makeMesh('flap_buckle_clasp', makeRoundedBox(0.038 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.4), matRubber));
    buckleMale.position.set(0, -L.flapSkirtH * 0.92, L.pouchD + 0.012 * S);
    lidOpenOffset.add(buckleMale);

    const pullCord = makeMesh('flap_pull_cord', makeTaperedTube([
        [-0.010 * S, -L.flapSkirtH * 1.02, L.pouchD + 0.012 * S],
        [0, -L.flapSkirtH * 1.24, L.pouchD + 0.018 * S],
        [0.010 * S, -L.flapSkirtH * 1.02, L.pouchD + 0.012 * S]
    ], 0.004 * S, 10, 6), matHardware);
    lidOpenOffset.add(pullCord);

    // 4. Asymmetric Side Hardware: Chem-Light Beacon (-X) & Optional Side Mag Holster (+X)
    const dRingMount = makeMesh('side_dring_mount', makeRoundedBox(0.016 * S, 0.030 * S, 0.026 * S, 0.004 * S, 2, 2.3), matWebbing);
    dRingMount.position.set(-L.pouchW * 0.5 - 0.004 * S, L.pouchCenterY + 0.042 * S, L.pouchCenterZ);
    packSwayPivot.add(dRingMount);

    const dRingLoop = makeMesh('side_dring_loop', makeTaperedTube([
        [0, 0.008 * S, -0.010 * S],
        [-0.018 * S, 0, -0.008 * S],
        [-0.018 * S, -0.012 * S, 0],
        [-0.018 * S, 0, 0.008 * S],
        [0, 0.008 * S, 0.010 * S]
    ], 0.0038 * S, 12, 6), matHardware);
    dRingLoop.position.set(-L.pouchW * 0.5 - 0.008 * S, L.pouchCenterY + 0.038 * S, L.pouchCenterZ);
    packSwayPivot.add(dRingLoop);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [-L.pouchW * 0.5 - 0.024 * S, L.pouchCenterY - 0.010 * S, L.pouchCenterZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-18, 18] }
    }));
    const beaconTube = makeMesh('chemlight_beacon_core', makeLatheProfile([
        [0, -0.044 * S], [L.rBeacon, -0.044 * S], [L.rBeacon, 0.038 * S], [0, 0.038 * S]
    ], 12), matBeaconCore, false);
    const beaconCapTop = makeMesh('chemlight_cap_top', makeLatheProfile([
        [0, 0.034 * S], [L.rBeacon * 1.18, 0.034 * S], [L.rBeacon * 1.18, 0.050 * S], [0, 0.050 * S]
    ], 12), matRubber);
    const beaconCapBot = makeMesh('chemlight_cap_bot', makeLatheProfile([
        [0, -0.052 * S], [L.rBeacon * 1.12, -0.052 * S], [L.rBeacon * 1.12, -0.040 * S], [0, -0.040 * S]
    ], 12), matRubber);
    corePivot.add(beaconTube, beaconCapTop, beaconCapBot);

    if (hasSideMagPouch) {
        const sideX = L.pouchW * 0.5 + 0.024 * S;
        const sideHolster = markNamedPart(makeMesh(
            'side_mag_holster',
            makeRecessedPanel(0.044 * S, 0.125 * S, 0.052 * S, 0.007 * S, 0.075 * S, 0.006 * S, { upAxis: '+y' }),
            matWebbing
        ));
        sideHolster.position.set(sideX, L.pouchCenterY - 0.012 * S, L.pouchCenterZ);
        packSwayPivot.add(sideHolster);

        const sideMag = markNamedPart(makeMesh('side_tactical_mag', makeRoundedBox(0.026 * S, 0.135 * S, 0.036 * S, 0.004 * S, 2, 2.4), matRubber));
        sideMag.position.set(sideX, L.pouchCenterY + 0.014 * S, L.pouchCenterZ);
        packSwayPivot.add(sideMag);

        const sideMagBase = makeMesh('side_mag_baseplate', makeRoundedBox(0.030 * S, 0.014 * S, 0.042 * S, 0.003 * S, 2, 2.3), matHardware);
        sideMagBase.position.set(sideX, L.pouchCenterY + 0.082 * S, L.pouchCenterZ);
        packSwayPivot.add(sideMagBase);

        const sideBungee = makeMesh('side_mag_bungee', makeTaperedTube([
            [sideX, L.pouchCenterY + 0.042 * S, L.pouchCenterZ - 0.024 * S],
            [sideX + 0.006 * S, L.pouchCenterY + 0.094 * S, L.pouchCenterZ],
            [sideX, L.pouchCenterY + 0.042 * S, L.pouchCenterZ + 0.024 * S]
        ], 0.0035 * S, 12, 6), matCordura);
        packSwayPivot.add(sideBungee);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.pouchCenterY + 0.030 * S, L.pouchCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOpenOffset, [0, L.flapThick + 0.010 * S, L.pouchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({ name: 'col_backplate', type: 'box', parentNode: animGroup, center: [0, 0, L.plateD * 0.5], halfExtents: [L.plateW * 0.5, L.plateH * 0.5, L.plateD * 0.7], layer: 'equipment' });
    addCollider({ name: 'col_pouch_body', type: 'box', parentNode: packSwayPivot, center: [0, L.pouchCenterY, L.pouchCenterZ], halfExtents: [L.pouchW * 0.52, L.pouchH * 0.52, L.pouchD * 0.55], layer: 'equipment' });
    addCollider({ name: 'col_pouch_lid', type: 'box', parentNode: lidOpenOffset, center: [0, L.flapThick * 0.5, L.pouchD * 0.5], halfExtents: [L.pouchW * 0.54, 0.022 * S, L.pouchD * 0.56], layer: 'equipment' });
    if (hasSideMagPouch) {
        addCollider({ name: 'col_side_mag', type: 'box', parentNode: packSwayPivot, center: [L.pouchW * 0.5 + 0.024 * S, L.pouchCenterY + 0.006 * S, L.pouchCenterZ], halfExtents: [0.026 * S, 0.080 * S, 0.030 * S], layer: 'equipment' });
    }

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