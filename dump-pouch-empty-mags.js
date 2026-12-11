// Asset: dump_pouch_empty_mags | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical MOLLE dump pouch with empty curved rifle magazines, articulated storm flap, and side chem-light.

export const meta = {
    id: 'dump_pouch_empty_mags',
    name: 'Tactical Dump Pouch & Empty Mags',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_pouch', 'ammo_storage'],
    sceneTags: ['dump_pouch', 'tactical', 'military', 'magazines', 'wearable', 'ammo_quiver', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_green', options: ['ranger_green', 'coyote_tan', 'night_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        emptyMagCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasSideChemLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Patrol Dump', values: { colorway: 'ranger_green', strapMode: 'tucked', emptyMagCount: 3, hasSideChemLight: true, openAmount: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout Pouch', values: { colorway: 'coyote_tan', strapMode: 'tucked', emptyMagCount: 1, hasSideChemLight: false, openAmount: 0.25, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full Rig Overflow', values: { colorway: 'coyote_tan', strapMode: 'worn', emptyMagCount: 4, hasSideChemLight: true, openAmount: 1.0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Chem-Glow', values: { colorway: 'night_ops', strapMode: 'worn', emptyMagCount: 3, hasSideChemLight: true, openAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stowed Storm Flap', values: { colorway: 'night_ops', strapMode: 'tucked', emptyMagCount: 2, hasSideChemLight: false, openAmount: 0.0, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['tactical_plate_carrier', 'riflemans_ammo_rig', 'combat_drop_leg_holster', 'tactical_carbine_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeVaultedChestBox, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_green', 'coyote_tan', 'night_ops'], 'ranger_green');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const emptyMagCount = clampInt(options.emptyMagCount, 1, 4, 3);
    const hasSideChemLight = options.hasSideChemLight !== undefined ? Boolean(options.hasSideChemLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, strapMode, emptyMagCount, hasSideChemLight, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_green: {
            cordura: '#3D5241', webbing: '#2B3A2E', polymer: '#363C42', rubber: '#262A2F',
            metal: '#7D8792', brass: '#C89B4B', follower: '#E86A2C', glow: '#39FF88',
            patchBg: '#27332A', patchInk: '#D8E2CE'
        },
        coyote_tan: {
            cordura: '#9E825E', webbing: '#745D41', polymer: '#4A433B', rubber: '#2B2825',
            metal: '#8A867E', brass: '#D4A24C', follower: '#F07828', glow: '#FF9E2C',
            patchBg: '#5C4A34', patchInk: '#F6E8CE'
        },
        night_ops: {
            cordura: '#2D333C', webbing: '#1F242B', polymer: '#3B424D', rubber: '#1B1E24',
            metal: '#9AA6B4', brass: '#B6955A', follower: '#FF5A36', glow: '#00E5FF',
            patchBg: '#1C2027', patchInk: '#A8D8EE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_green;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        mountPlateW: 0.175 * S,
        mountPlateH: 0.165 * S,
        mountPlateD: 0.018 * S,
        pouchWBot: 0.205 * S,
        pouchWTop: 0.235 * S,
        pouchH: 0.255 * S,
        pouchDBot: 0.115 * S,
        pouchDTop: 0.132 * S,
        wallThick: 0.014 * S,
        swayPivotY: 0.078 * S,
        swayPivotZ: 0.020 * S,
        pouchCenterY: -0.105 * S,
        pouchCenterZ: 0.072 * S,
        mouthY: 0.022 * S,
        flapHingeZ: 0.024 * S,
        flapW: 0.210 * S,
        flapD: 0.128 * S,
        flapThick: 0.016 * S,
        magW: 0.032 * S,
        magH: 0.195 * S,
        magD: 0.072 * S,
        rGrommet: 0.014 * S,
        rSnap: 0.010 * S,
        rCord: 0.005 * S,
        rChemOuter: 0.012 * S,
        rChemInner: 0.007 * S,
        chemLen: 0.128 * S,
        emptyMagCount,
        openAmount
    });

    const matCordura = makeMat('mat_pouch_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_pouch_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.78, metalness: 0.03, microKind: 'cloth', aoMode: 'warm'
    });
    const matPolymer = makeMat('mat_mag_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.54, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_tactical_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.68, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFollower = makeMat('mat_mag_follower', 'cloth_accent', {
        color: pal.follower, roughness: 0.44, metalness: 0.04
    });
    const matChemGlass = makeMat('mat_chemlight_shell', 'glass_clear', {
        color: pal.glow, roughness: 0.14, metalness: 0.10, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlowCore = makeMat('mat_chemlight_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_morale_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.setLineDash([8, 6]);
        ctx.lineWidth = 2;
        ctx.strokeRect(15, 15, w - 30, h - 30);
        ctx.setLineDash([]);
        ctx.fillStyle = pal.patchInk;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DUMP // 04', w * 0.5, h * 0.42, w - 44);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('EMPTY MAGS', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_green;
        if (matByName.mat_pouch_cordura) matByName.mat_pouch_cordura.color.set(p.cordura);
        if (matByName.mat_pouch_webbing) matByName.mat_pouch_webbing.color.set(p.webbing);
        if (matByName.mat_mag_polymer) matByName.mat_mag_polymer.color.set(p.polymer);
        if (matByName.mat_tactical_rubber) matByName.mat_tactical_rubber.color.set(p.rubber);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.metal);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_mag_follower) matByName.mat_mag_follower.color.set(p.follower);
        if (matByName.mat_chemlight_shell) matByName.mat_chemlight_shell.color.set(p.glow);
        if (matByName.mat_chemlight_core) {
            matByName.mat_chemlight_core.color.set(p.glow);
            setDayEmissive(matByName.mat_chemlight_core, p.glow, 0.35);
            setNightEmissive(matByName.mat_chemlight_core, p.glow, 1.5);
        }
    });

    // 1. Rear MOLLE Mounting Plate & Belt-Loop Straps (Stationary on animGroup, mounting face at z = 0)
    const mountPlate = markNamedPart(makeMesh(
        'molle_mount_plate',
        makeRoundedBox(L.mountPlateW, L.mountPlateH, L.mountPlateD, 0.008 * S, 2, 2.4),
        matWebbing
    ));
    mountPlate.position.set(0, 0.005 * S, L.mountPlateD * 0.5);
    animGroup.add(mountPlate);

    for (const [idx, sx] of [-0.048 * S, 0.048 * S].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const molleStrap = makeMesh(
            `molle_rear_strap_${tag}`,
            makeRoundedBox(0.030 * S, L.mountPlateH + 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matCordura
        );
        molleStrap.position.set(sx, 0.005 * S, 0.006 * S);
        animGroup.add(molleStrap);

        const snapGeo = makeLatheProfile([
            [0, 0], [L.rSnap, 0], [L.rSnap, 0.004 * S], [L.rSnap * 0.72, 0.007 * S], [0, 0.007 * S]
        ], 12);
        const snapBtn = makeMesh(`molle_snap_${tag}`, snapGeo, matBrass);
        snapBtn.rotation.x = -Math.PI * 0.5;
        snapBtn.position.set(sx, -0.056 * S, 0.001 * S);
        animGroup.add(snapBtn);

        const topLoop = makeMesh(
            `belt_anchor_loop_${tag}`,
            makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.3),
            matRubber
        );
        topLoop.position.set(sx, L.swayPivotY, 0.014 * S);
        animGroup.add(topLoop);
    }

    if (strapMode === 'worn') {
        const strapA = makeMesh(
            'worn_cross_strap_l',
            makeTorsoConformedStrap(clr, [-0.065 * S, L.swayPivotY, 0.012 * S], [0.065 * S, L.swayPivotY - 0.16 * S, 0.012 * S], {
                mode: 'cross_chest', strapWidth: 0.034 * S, strapThick: 0.008 * S, clearance: 0.016 * S
            }),
            matWebbing
        );
        const strapB = makeMesh(
            'worn_cross_strap_r',
            makeTorsoConformedStrap(clr, [0.065 * S, L.swayPivotY, 0.012 * S], [-0.065 * S, L.swayPivotY - 0.16 * S, 0.012 * S], {
                mode: 'cross_chest', strapWidth: 0.034 * S, strapThick: 0.008 * S, clearance: 0.020 * S
            }),
            matWebbing
        );
        const buckle = makeMesh(
            'worn_qr_buckle',
            makeRoundedBox(0.054 * S, 0.040 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matRubber
        );
        buckle.position.set(0, L.swayPivotY + 0.018 * S, 0.022 * S);
        animGroup.add(strapA, strapB, buckle);
    }

    // 2. Main Articulated Dump Pouch Body (pack_sway_pivot)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const pouchBody = markNamedPart(makeMesh(
        'dump_pouch_body',
        makeVaultedChestBox(L.pouchWBot, L.pouchWTop, L.pouchH, L.pouchDBot, L.pouchDTop, 0, {
            hollow: true, wallThickness: L.wallThick
        }),
        matCordura
    ));
    pouchBody.position.set(0, L.pouchCenterY, L.pouchCenterZ);
    packSwayPivot.add(pouchBody);

    const interiorFloor = makeMesh(
        'pouch_interior_liner',
        makeRoundedBox(L.pouchWBot - L.wallThick * 2.4, 0.014 * S, L.pouchDBot - L.wallThick * 2.4, 0.004 * S, 2, 2.2),
        matRubber
    );
    interiorFloor.position.set(0, L.pouchCenterY - L.pouchH * 0.5 + L.wallThick + 0.004 * S, L.pouchCenterZ);
    packSwayPivot.add(interiorFloor);

    const bottomSkid = makeMesh(
        'pouch_bottom_skid',
        makeRoundedBox(L.pouchWBot * 0.86, 0.016 * S, L.pouchDBot * 0.84, 0.006 * S, 2, 2.4),
        matRubber
    );
    bottomSkid.position.set(0, L.pouchCenterY - L.pouchH * 0.5 - 0.003 * S, L.pouchCenterZ);
    packSwayPivot.add(bottomSkid);

    const grommetGeo = makeLatheProfile([
        [0, 0], [L.rGrommet * 0.55, 0], [L.rGrommet, 0.002 * S], [L.rGrommet, 0.008 * S], [L.rGrommet * 0.55, 0.008 * S], [0, 0.006 * S]
    ], 14);
    const drainGrommet = makeMesh('pouch_drain_grommet', grommetGeo, matBrass);
    drainGrommet.position.set(0, L.pouchCenterY - L.pouchH * 0.5 - 0.012 * S, L.pouchCenterZ);
    packSwayPivot.add(drainGrommet);

    // Sculpted rolled top rim collar + elastic drawstring shock cord + cord-lock toggle
    const rimPts = [];
    const rimSegs = 20;
    const rxRim = L.pouchWTop * 0.49;
    const rzRim = L.pouchDTop * 0.48;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * rxRim;
        const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * rzRim;
        rimPts.push([sx, L.mouthY + Math.sin(a * 4) * 0.003 * S, L.pouchCenterZ + sz]);
    }
    const rimCollar = markNamedPart(makeMesh(
        'pouch_rim_collar',
        makeTaperedTube(rimPts, 0.013 * S, 24, 10, { closed: true }),
        matWebbing
    ));
    packSwayPivot.add(rimCollar);

    const cordPts = rimPts.map(([x, y, z]) => [x * 1.045, y - 0.016 * S, L.pouchCenterZ + (z - L.pouchCenterZ) * 1.055]);
    const shockCord = makeMesh(
        'pouch_drawstring_cord',
        makeTaperedTube(cordPts, L.rCord, 24, 8, { closed: true }),
        matRubber
    );
    packSwayPivot.add(shockCord);

    const cordLock = markNamedPart(makeMesh(
        'drawstring_cord_lock',
        makeRoundedBox(0.026 * S, 0.028 * S, 0.020 * S, 0.007 * S, 2, 2.5),
        matRubber
    ));
    cordLock.position.set(0, L.mouthY - 0.018 * S, L.pouchCenterZ + L.pouchDTop * 0.5 + 0.012 * S);
    const cordLockBtn = makeMesh(
        'drawstring_lock_button',
        makeRoundedBox(0.016 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4),
        matMetal
    );
    cordLockBtn.position.set(0, 0.014 * S, 0);
    cordLock.add(cordLockBtn);
    packSwayPivot.add(cordLock);

    // Front PALS/MOLLE Webbing Rows & Velcro Morale Patch
    const frontFaceZ = L.pouchCenterZ + L.pouchDTop * 0.485;
    for (const [rIdx, wy] of [L.pouchCenterY - 0.048 * S, L.pouchCenterY - 0.095 * S].entries()) {
        const webStrip = makeMesh(
            `front_molle_row_${rIdx + 1}`,
            makeRoundedBox(L.pouchWBot * 0.94, 0.024 * S, 0.010 * S, 0.003 * S, 2, 2.3),
            matWebbing
        );
        webStrip.position.set(0, wy, frontFaceZ + 0.003 * S);
        packSwayPivot.add(webStrip);

        for (const [tIdx, tx] of [-0.045 * S, 0.045 * S].entries()) {
            const barTack = makeMesh(
                `molle_bartack_${rIdx + 1}_${tIdx + 1}`,
                makeRoundedBox(0.008 * S, 0.026 * S, 0.014 * S, 0.002 * S, 2, 2.2),
                matRubber
            );
            barTack.position.set(tx, wy, frontFaceZ + 0.004 * S);
            packSwayPivot.add(barTack);
        }
    }

    const patchBase = markNamedPart(makeMesh(
        'front_velcro_patch_base',
        makeRoundedBox(0.118 * S, 0.058 * S, 0.010 * S, 0.004 * S, 2, 2.3),
        matWebbing
    ));
    patchBase.position.set(0, L.pouchCenterY + 0.036 * S, frontFaceZ + 0.006 * S);
    packSwayPivot.add(patchBase);
    mountSurfaceDecal('morale_patch_decal', patchBase, matPatchDecal, [0.106 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: packSwayPivot
    });

    // Side MOLLE Webbing Loops (Left +X and Right -X)
    for (const [sIdx, sideX] of [1, -1].entries()) {
        const tag = sIdx === 0 ? 'l' : 'r';
        const sideLoop = makeMesh(
            `side_molle_loop_${tag}`,
            makeRoundedBox(0.012 * S, 0.028 * S, L.pouchDBot * 0.78, 0.004 * S, 2, 2.3),
            matWebbing
        );
        sideLoop.position.set(sideX * (L.pouchWBot * 0.5 + 0.005 * S), L.pouchCenterY + 0.018 * S, L.pouchCenterZ);
        packSwayPivot.add(sideLoop);
    }

    // 3. Articulated Top Storm Flap (flap_lid_pivot -> flap_lid_offset, capped at -90 deg so zero back-plane clipping)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.mouthY + 0.008 * S, L.flapHingeZ], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 0] }, defaultOpenRatio: openAmount
    }));
    const flapAngleRad = -openAmount * (88 * Math.PI / 180);
    const flapOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [flapAngleRad, 0, 0] });

    const flapBody = markNamedPart(makeMesh(
        'storm_flap_panel',
        makeRoundedBox(L.flapW, L.flapThick, L.flapD, 0.007 * S, 2, 2.5),
        matCordura
    ));
    flapBody.position.set(0, 0.006 * S, L.flapD * 0.48);
    flapOffset.add(flapBody);

    const flapTrim = makeMesh(
        'storm_flap_edge_trim',
        makeRoundedBox(L.flapW * 0.88, 0.010 * S, 0.024 * S, 0.004 * S, 2, 2.3),
        matWebbing
    );
    flapTrim.position.set(0, 0.012 * S, L.flapD * 0.88);
    flapOffset.add(flapTrim);

    const flapPullTab = makeMesh(
        'storm_flap_pull_tab',
        makeRoundedBox(0.044 * S, 0.012 * S, 0.032 * S, 0.004 * S, 2, 2.4),
        matRubber
    );
    flapPullTab.position.set(0, 0.006 * S, L.flapD * 0.98);
    flapOffset.add(flapPullTab);

    // 4. Empty Magazines Bundle (arrow_bundle_pivot)
    const bundlePivot = markNamedPart(mountPivotAtLocal('arrow_bundle_pivot', packSwayPivot, [0, L.pouchCenterY + 0.015 * S, L.pouchCenterZ], {
        role: 'ammo_bundle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const magSlots = [
        { x: -0.056 * S, z: -0.008 * S, rx: 0.14, ry: 0.18, rz: 0.16, flipped: false },
        { x: 0.004 * S, z: 0.010 * S, rx: -0.10, ry: -0.22, rz: -0.08, flipped: true },
        { x: 0.058 * S, z: -0.004 * S, rx: 0.12, ry: -0.14, rz: -0.17, flipped: false },
        { x: -0.024 * S, z: 0.014 * S, rx: -0.15, ry: 0.30, rz: 0.11, flipped: true }
    ];
    // Lower magazines neatly inside cavity when storm flap is nearly closed (openAmount < 0.25)
    const magLiftY = openAmount >= 0.25 ? (0.046 + openAmount * 0.022) * S : -0.018 * S;
    const magActiveH = openAmount >= 0.25 ? L.magH : L.magH * 0.82;

    for (let i = 0; i < emptyMagCount; i++) {
        const slot = magSlots[i];
        const magGrp = makeGroup(`empty_mag_${i + 1}_group`);
        magGrp.position.set(slot.x, magLiftY, slot.z);
        const tiltScale = openAmount >= 0.25 ? 1.0 : 0.25;
        magGrp.rotation.set(slot.rx * tiltScale, slot.ry, slot.rz * tiltScale);

        const magLower = makeMesh(
            `empty_mag_${i + 1}_body`,
            makeRoundedBox(L.magW, magActiveH * 0.62, L.magD, 0.006 * S, 2, 2.3),
            matPolymer
        );
        magLower.position.set(0, -magActiveH * 0.18, 0);
        magGrp.add(magLower);

        const magUpper = makeMesh(
            `empty_mag_${i + 1}_curve_upper`,
            makeRoundedBox(L.magW * 0.98, magActiveH * 0.44, L.magD * 0.98, 0.006 * S, 2, 2.3),
            matPolymer
        );
        magUpper.position.set(0, magActiveH * 0.24, 0.010 * S);
        magUpper.rotation.x = 0.16;
        magGrp.add(magUpper);

        const ribBand = makeMesh(
            `empty_mag_${i + 1}_grip_rib`,
            makeRoundedBox(L.magW + 0.006 * S, 0.022 * S, L.magD + 0.005 * S, 0.004 * S, 2, 2.2),
            matRubber
        );
        ribBand.position.set(0, 0.004 * S, 0.002 * S);
        magGrp.add(ribBand);

        if (slot.flipped) {
            // Dropped baseplate-up: chunky Ranger pull-loop floorplate at top
            const basePlate = makeMesh(
                `empty_mag_${i + 1}_baseplate`,
                makeRoundedBox(L.magW + 0.008 * S, 0.018 * S, L.magD + 0.010 * S, 0.005 * S, 2, 2.4),
                matRubber
            );
            basePlate.position.set(0, magActiveH * 0.47, 0.016 * S);
            basePlate.rotation.x = 0.16;
            magGrp.add(basePlate);

            const pullLoop = makeMesh(
                `empty_mag_${i + 1}_pull_loop`,
                makeTaperedTube([
                    [0, magActiveH * 0.48, -0.008 * S],
                    [0, magActiveH * 0.59, 0.006 * S],
                    [0, magActiveH * 0.59, 0.032 * S],
                    [0, magActiveH * 0.48, 0.038 * S]
                ], 0.0055 * S, 12, 8),
                matRubber
            );
            magGrp.add(pullLoop);
        } else {
            // Dropped feed-lips-up: steel feed lips + high-vis orange empty follower
            const feedCollar = makeMesh(
                `empty_mag_${i + 1}_feed_lips`,
                makeRoundedBox(L.magW * 0.88, 0.018 * S, L.magD * 0.84, 0.004 * S, 2, 2.2),
                matMetal
            );
            feedCollar.position.set(0, magActiveH * 0.46, 0.015 * S);
            feedCollar.rotation.x = 0.16;
            magGrp.add(feedCollar);

            const emptyFollower = makeMesh(
                `empty_mag_${i + 1}_follower`,
                makeRoundedBox(L.magW * 0.64, 0.014 * S, L.magD * 0.66, 0.003 * S, 2, 2.2),
                matFollower
            );
            emptyFollower.position.set(0, magActiveH * 0.495, 0.017 * S);
            emptyFollower.rotation.x = 0.16;
            magGrp.add(emptyFollower);
        }

        bundlePivot.add(magGrp);
    }

    // 5. Asymmetric Side Accessories (Chem-Light + Carabiner on -X, Micro IR Beacon on +X)
    if (hasSideChemLight) {
        const rightSideX = -(L.pouchWBot * 0.5 + 0.018 * S);

        const carabinerLoop = markNamedPart(makeMesh(
            'side_carabiner_loop',
            makeTaperedTube([
                [rightSideX, L.pouchCenterY + 0.040 * S, L.pouchCenterZ - 0.018 * S],
                [rightSideX - 0.012 * S, L.pouchCenterY + 0.012 * S, L.pouchCenterZ - 0.024 * S],
                [rightSideX - 0.012 * S, L.pouchCenterY - 0.016 * S, L.pouchCenterZ],
                [rightSideX - 0.004 * S, L.pouchCenterY + 0.006 * S, L.pouchCenterZ + 0.022 * S],
                [rightSideX, L.pouchCenterY + 0.040 * S, L.pouchCenterZ + 0.012 * S]
            ], 0.0048 * S, 16, 8, { closed: true }),
            matMetal
        ));
        packSwayPivot.add(carabinerLoop);

        const chemBand = makeMesh(
            'chemlight_elastic_band',
            makeRoundedBox(0.026 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, 2.3),
            matRubber
        );
        chemBand.position.set(rightSideX - 0.006 * S, L.pouchCenterY - 0.025 * S, L.pouchCenterZ + 0.012 * S);
        packSwayPivot.add(chemBand);

        const chemCoreGeo = makeLatheProfile([
            [0, -L.chemLen * 0.44], [L.rChemInner, -L.chemLen * 0.44],
            [L.rChemInner, L.chemLen * 0.44], [0, L.chemLen * 0.44]
        ], 12);
        const chemCore = markNamedPart(makeMesh('side_chemlight_core', chemCoreGeo, matGlowCore, false));
        chemCore.position.set(rightSideX - 0.010 * S, L.pouchCenterY - 0.024 * S, L.pouchCenterZ + 0.014 * S);
        chemCore.rotation.z = 0.09;
        packSwayPivot.add(chemCore);

        const chemShellGeo = makeLatheProfile([
            [0, -L.chemLen * 0.5], [L.rChemOuter, -L.chemLen * 0.47],
            [L.rChemOuter, L.chemLen * 0.47], [0, L.chemLen * 0.5]
        ], 14);
        const chemShell = makeMesh('side_chemlight_shell', chemShellGeo, matChemGlass, false);
        chemShell.position.copy(chemCore.position);
        chemShell.rotation.copy(chemCore.rotation);
        packSwayPivot.add(chemShell);

        const chemCap = makeMesh(
            'side_chemlight_cap',
            makeRoundedBox(L.rChemOuter * 2.2, 0.020 * S, L.rChemOuter * 2.2, 0.004 * S, 2, 2.2),
            matRubber
        );
        chemCap.position.set(rightSideX - 0.015 * S, L.pouchCenterY + L.chemLen * 0.45 - 0.022 * S, L.pouchCenterZ + 0.014 * S);
        chemCap.rotation.z = 0.09;
        packSwayPivot.add(chemCap);

        // Micro Marker Beacon on opposite (+X) upper side loop
        const leftSideX = L.pouchWBot * 0.5 + 0.014 * S;
        const beaconBody = markNamedPart(makeMesh(
            'side_ir_beacon_housing',
            makeRoundedBox(0.022 * S, 0.044 * S, 0.030 * S, 0.006 * S, 2, 2.4),
            matPolymer
        ));
        beaconBody.position.set(leftSideX, L.pouchCenterY + 0.020 * S, L.pouchCenterZ + 0.010 * S);
        packSwayPivot.add(beaconBody);

        const beaconLens = makeMesh(
            'side_ir_beacon_lens',
            makeRoundedBox(0.012 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.5),
            matGlowCore,
            false
        );
        beaconLens.position.set(leftSideX + 0.008 * S, L.pouchCenterY + 0.028 * S, L.pouchCenterZ + 0.010 * S);
        packSwayPivot.add(beaconLens);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('arrow_draw', packSwayPivot, [0, L.mouthY + 0.05 * S, L.pouchCenterZ], [0, 0, 0], { accepts: ['projectile', 'prop_small'] });

    addAutoCollider([pouchBody, rimCollar, bottomSkid], {
        name: 'col_dump_pouch_body', type: 'box', parentNode: packSwayPivot, pad: 0.008 * S, layer: 'equipment'
    });
    addAutoCollider([mountPlate], {
        name: 'col_molle_mount', type: 'box', parentNode: animGroup, pad: 0.006 * S, layer: 'equipment'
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