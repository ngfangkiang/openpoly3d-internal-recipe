// Asset: tactical_grenade_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Sculpted Cordura MOLLE grenade pouch with hollow cavity, articulated flap lid, grenade payload & chem-light.

export const meta = {
    id: 'tactical_grenade_pouch',
    name: 'Tactical Grenade Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_lid', 'ammo_storage'],
    sceneTags: ['tactical', 'military', 'pouch', 'grenade', 'wearable', 'back_mount', 'molle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_od', options: ['ranger_od', 'coyote_tan', 'night_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        pouchCells: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasSideChemLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Single Pouch',
            values: { colorway: 'ranger_od', strapMode: 'tucked', pouchCells: 1, hasSideChemLight: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Sealed Cell',
            values: { colorway: 'ranger_od', strapMode: 'tucked', pouchCells: 1, hasSideChemLight: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Coyote Twin Bandolier',
            values: { colorway: 'coyote_tan', strapMode: 'worn', pouchCells: 2, hasSideChemLight: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Twin IR',
            values: { colorway: 'night_ops', strapMode: 'tucked', pouchCells: 2, hasSideChemLight: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Sling Deployment',
            values: { colorway: 'coyote_tan', strapMode: 'worn', pouchCells: 1, hasSideChemLight: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_frag_grenade', 'molle_plate_carrier', 'nvg_goggle_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeOffsetGroup, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile,
        evalWearableClearance, makeTorsoConformedStrap, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'night_ops'], 'ranger_od');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pouchCells = clampInt(options.pouchCells, 1, 2, 1);
    const hasSideChemLight = options.hasSideChemLight !== undefined ? Boolean(options.hasSideChemLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, strapMode, pouchCells, hasSideChemLight, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_od: {
            fabric: '#4A5D3F',
            webbing: '#35422D',
            polymer: '#2B3036',
            metal: '#C29B48',
            grenade: '#3F5239',
            pullTab: '#D4A24C',
            glow: '#44FF7A',
            patchBg: '#2E3828',
            patchInk: '#E6DFC5'
        },
        coyote_tan: {
            fabric: '#9B7D54',
            webbing: '#6E5536',
            polymer: '#3A342E',
            metal: '#B8C4D0',
            grenade: '#4E5B43',
            pullTab: '#C93B4B',
            glow: '#FF9E2C',
            patchBg: '#5C472D',
            patchInk: '#FFF4DC'
        },
        night_ops: {
            fabric: '#2E343D',
            webbing: '#1F242B',
            polymer: '#171B21',
            metal: '#9AA6B4',
            grenade: '#37414B',
            pullTab: '#2F6FD6',
            glow: '#00E5FF',
            patchBg: '#191E26',
            patchInk: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const cellW = 0.136 * S;
    const cellGap = 0.014 * S;
    const totalCellW = pouchCells === 2 ? cellW * 2 + cellGap : cellW;

    const L = strictLayout({
        S,
        pouchCells,
        cellW,
        cellGap,
        totalCellW,
        pouchH: 0.174 * S,
        pouchD: 0.118 * S,
        wallT: 0.014 * S,
        plateW: totalCellW + 0.022 * S,
        plateH: 0.184 * S,
        plateD: 0.016 * S,
        plateZ: 0.012 * S,
        swayY: 0.068 * S,
        swayZ: 0.020 * S,
        lidThick: 0.018 * S,
        rGrenade: 0.044 * S,
        rFuze: 0.015 * S,
        rRing: 0.014 * S,
        rChem: 0.010 * S,
        rGrommet: 0.011 * S,
        rSnap: 0.0085 * S
    });

    const matFabric = makeMat('mat_cordura_fabric', 'primary_surface', {
        color: pal.fabric,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_webbing_trim', 'secondary_trim', {
        color: pal.webbing,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather',
        weathering: 'subtle'
    });
    const matPolymer = makeMat('mat_polymer_buckle', 'secondary_trim', {
        color: pal.polymer,
        roughness: 0.46,
        metalness: 0.06
    });
    const matPullTab = makeMat('mat_pull_tab', 'cloth_accent', {
        color: pal.pullTab,
        roughness: 0.56,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGrenade = makeMat('mat_grenade_shell', 'cloth_accent', {
        color: pal.grenade,
        roughness: 0.52,
        metalness: 0.14,
        microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_chemlight_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.08,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matPatch = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.patchInk;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M67 // FRAG', w * 0.5, h * 0.40, w - 32);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('LOT-04B  UNIT-7', w * 0.5, h * 0.74, w - 32);
    }, {
        width: 256,
        height: 128,
        roughness: 0.78,
        metalness: 0.02,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_cordura_fabric) matByName.mat_cordura_fabric.color.set(p.fabric);
        if (matByName.mat_webbing_trim) matByName.mat_webbing_trim.color.set(p.webbing);
        if (matByName.mat_polymer_buckle) matByName.mat_polymer_buckle.color.set(p.polymer);
        if (matByName.mat_pull_tab) matByName.mat_pull_tab.color.set(p.pullTab);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_grenade_shell) matByName.mat_grenade_shell.color.set(p.grenade);
        if (matByName.mat_chemlight_glow) {
            matByName.mat_chemlight_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_chemlight_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_chemlight_glow, p.glow, 1.5);
        }
    });

    // 1. Rear MOLLE Anchor Backplate (mounted on animGroup, rear face aligned at z >= 0)
    const backplate = markNamedPart(makeMesh(
        'molle_backplate',
        makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008 * S, 2, 2.3),
        matWebbing
    ));
    backplate.position.set(0, 0, L.plateZ);
    animGroup.add(backplate);

    // Back-3/4 MOLLE PALS horizontal channels + vertical tuck straps + brass snap studs
    const palsYLevels = [-0.052 * S, 0, 0.052 * S];
    for (const [idx, py] of palsYLevels.entries()) {
        const bar = makeMesh(
            `molle_rear_bar_${idx + 1}`,
            makeRoundedBox(L.plateW - 0.016 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.2),
            matFabric
        );
        bar.position.set(0, py, 0.004 * S);
        animGroup.add(bar);
    }

    const strapCount = pouchCells === 2 ? 4 : 2;
    const strapSpan = L.plateW * 0.68;
    for (let i = 0; i < strapCount; i++) {
        const u = strapCount === 1 ? 0 : (i / (strapCount - 1)) - 0.5;
        const sx = u * strapSpan;
        const vStrap = makeMesh(
            `molle_tuck_strap_${i + 1}`,
            makeRoundedBox(0.024 * S, L.plateH - 0.014 * S, 0.007 * S, 0.003 * S, 2, 2.2),
            matPolymer
        );
        vStrap.position.set(sx, 0, 0.0035 * S);
        animGroup.add(vStrap);

        const snapGeo = makeLatheProfile([
            [0, -0.003 * S], [L.rSnap, -0.003 * S], [L.rSnap, 0.003 * S], [L.rSnap * 0.65, 0.005 * S], [0, 0.005 * S]
        ], 10);
        const snapStud = makeMesh(`molle_snap_stud_${i + 1}`, snapGeo, matMetal);
        snapStud.rotation.x = -Math.PI * 0.5;
        snapStud.position.set(sx, -L.plateH * 0.38, 0.002 * S);
        animGroup.add(snapStud);
    }

    // Upper anchor D-rings bridging backplate to sway hinge
    for (const [idx, sgn] of [-1, 1].entries()) {
        const dx = sgn * (L.plateW * 0.36);
        const tab = makeMesh(
            `anchor_tab_${idx + 1}`,
            makeRoundedBox(0.024 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matWebbing
        );
        tab.position.set(dx, L.plateH * 0.48, L.plateZ);
        animGroup.add(tab);

        const dRingPts = [
            [-0.013 * S, 0, 0], [-0.013 * S, 0.016 * S, 0], [0, 0.022 * S, 0],
            [0.013 * S, 0.016 * S, 0], [0.013 * S, 0, 0]
        ];
        const dRing = makeMesh(
            `anchor_dring_${idx + 1}`,
            makeTaperedTube(dRingPts, 0.004 * S, 12, 8, { closed: true }),
            matMetal
        );
        dRing.position.set(dx, L.plateH * 0.50, L.plateZ);
        animGroup.add(dRing);
    }

    // Optional cross-chest tactical bandolier when strapMode === 'worn'
    if (strapMode === 'worn') {
        const startAnchor = [-L.plateW * 0.36, L.plateH * 0.42, L.plateZ];
        const endAnchor = [L.plateW * 0.36, -L.plateH * 0.36, L.plateZ];
        const harnessGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
            mode: 'cross_chest',
            strapWidth: 0.036 * S,
            strapThick: 0.010 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        const harnessStrap = markNamedPart(makeMesh('cross_chest_bandolier', harnessGeo, matWebbing));
        animGroup.add(harnessStrap);

        const triglide = makeMesh(
            'strap_triglide_buckle',
            makeRoundedBox(0.044 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.2),
            matPolymer
        );
        triglide.position.set(-L.plateW * 0.38, L.plateH * 0.44, L.plateZ - 0.006 * S);
        animGroup.add(triglide);
    }

    // 2. Main Articulated Pack Sway Pivot
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Structural bridge plate linking sway pivot to pouch cells
    const spineBridge = makeMesh(
        'pouch_spine_bridge',
        makeRoundedBox(L.totalCellW * 0.94, L.pouchH * 0.88, 0.016 * S, 0.006 * S, 2, 2.3),
        matWebbing
    );
    spineBridge.position.set(0, -L.swayY, 0.006 * S);
    packSwayPivot.add(spineBridge);

    // Build 1 or 2 sculpted grenade pouch cells
    let primaryLidOffset = null;
    const cellCenterY = -L.swayY;
    const cellCenterZ = L.pouchD * 0.5 + 0.004 * S;
    const bodyTopY = cellCenterY + L.pouchH * 0.5;
    const bodyBackZ = cellCenterZ - L.pouchD * 0.5;
    const bodyFrontZ = cellCenterZ + L.pouchD * 0.5;

    for (let c = 0; c < pouchCells; c++) {
        const cx = pouchCells === 2 ? (c === 0 ? -(L.cellW + L.cellGap) * 0.5 : (L.cellW + L.cellGap) * 0.5) : 0;
        const idxTag = `${c + 1}`;

        // Hollow Cordura pouch cell (recessed upward opening cavity)
        const pouchBody = markNamedPart(makeMesh(
            `pouch_body_${idxTag}`,
            makeRecessedPanel(L.cellW, L.pouchH, L.pouchD, L.wallT, L.pouchH * 0.74, 0.014 * S, { upAxis: '+y' }),
            matFabric
        ));
        pouchBody.position.set(cx, cellCenterY, cellCenterZ);
        packSwayPivot.add(pouchBody);

        // Reinforced lower scuff boot (stepped outward by +0.008*S to prevent Z-fighting)
        const baseBoot = makeMesh(
            `pouch_base_boot_${idxTag}`,
            makeRoundedBox(L.cellW + 0.008 * S, L.pouchH * 0.28, L.pouchD + 0.008 * S, 0.014 * S, 2, 2.4),
            matWebbing
        );
        baseBoot.position.set(cx, cellCenterY - L.pouchH * 0.37, cellCenterZ);
        packSwayPivot.add(baseBoot);

        // Underside brass drainage grommet
        const grommetGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rGrommet, -0.004 * S], [L.rGrommet, 0.004 * S], [L.rGrommet * 0.55, 0.004 * S], [0, 0.002 * S]
        ], 12);
        const grommet = makeMesh(`pouch_drain_grommet_${idxTag}`, grommetGeo, matMetal);
        grommet.position.set(cx, cellCenterY - L.pouchH * 0.51 - 0.002 * S, cellCenterZ);
        packSwayPivot.add(grommet);

        // Front MOLLE webbing strap + vertical bar-tacks
        const frontMolle = makeMesh(
            `front_molle_bar_${idxTag}`,
            makeRoundedBox(L.cellW * 0.88, 0.026 * S, 0.009 * S, 0.004 * S, 2, 2.3),
            matWebbing
        );
        frontMolle.position.set(cx, cellCenterY - 0.012 * S, bodyFrontZ + 0.006 * S);
        packSwayPivot.add(frontMolle);

        // Front female quick-release buckle receiver
        const buckleRec = makeMesh(
            `buckle_receiver_${idxTag}`,
            makeRoundedBox(0.042 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.3),
            matPolymer
        );
        buckleRec.position.set(cx, cellCenterY - 0.022 * S, bodyFrontZ + 0.012 * S);
        packSwayPivot.add(buckleRec);

        // Tactical Velcro stencil decal on front upper face
        if (c === 0) {
            mountSurfaceDecal('pouch_unit_patch', pouchBody, matPatch, [L.cellW * 0.68, 0.044 * S], {
                face: '+z',
                surfaceOffset: 0.0045,
                offsetUV: [0, 0.036 * S],
                conformToSurface: 'auto',
                parent: packSwayPivot
            });
        }

        // Sculpted tactical frag grenade seated cleanly inside the hollow cavity
        const grenY = cellCenterY + 0.010 * S;
        const grenGeo = makeLatheProfile([
            [0, -L.rGrenade * 1.15],
            [L.rGrenade * 0.62, -L.rGrenade * 1.05],
            [L.rGrenade * 0.96, -L.rGrenade * 0.45],
            [L.rGrenade * 1.00, 0],
            [L.rGrenade * 0.94, L.rGrenade * 0.50],
            [L.rGrenade * 0.56, L.rGrenade * 0.98],
            [L.rFuze * 1.12, L.rGrenade * 1.12],
            [L.rFuze * 1.12, L.rGrenade * 1.48],
            [L.rFuze * 0.85, L.rGrenade * 1.56],
            [0, L.rGrenade * 1.56]
        ], 16);
        const grenadeBody = markNamedPart(makeMesh(`grenade_body_${idxTag}`, grenGeo, matGrenade));
        grenadeBody.position.set(cx, grenY, cellCenterZ);
        packSwayPivot.add(grenadeBody);

        // Brass fuze collar + striker cap
        const fuzeCap = makeMesh(
            `grenade_fuze_cap_${idxTag}`,
            makeRoundedBox(L.rFuze * 2.2, 0.020 * S, L.rFuze * 2.1, 0.005 * S, 2, 2.3),
            matMetal
        );
        fuzeCap.position.set(cx, grenY + L.rGrenade * 1.50, cellCenterZ);
        packSwayPivot.add(fuzeCap);

        // Curved safety spoon lever hugging grenade flank
        const spoonPts = [
            [0, L.rGrenade * 1.54, 0],
            [L.rGrenade * 0.72, L.rGrenade * 1.42, 0.004 * S],
            [L.rGrenade * 1.06, L.rGrenade * 0.72, 0.006 * S],
            [L.rGrenade * 1.04, -L.rGrenade * 0.20, 0.004 * S]
        ];
        const spoon = makeMesh(
            `grenade_spoon_${idxTag}`,
            makeTaperedTube(spoonPts, [0.006 * S, 0.007 * S, 0.007 * S, 0.005 * S], 10, 6, { profile: 'strap', aspect: 1.8 }),
            matMetal
        );
        spoon.position.set(cx, grenY, cellCenterZ);
        packSwayPivot.add(spoon);

        // Brass safety pull-pin ring peeking above the pouch rim
        const ringPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([
                -L.rFuze * 1.0 - Math.cos(a) * L.rRing,
                L.rGrenade * 1.52 + Math.sin(a) * L.rRing,
                0.008 * S
            ]);
        }
        const pullRing = makeMesh(
            `grenade_pull_ring_${idxTag}`,
            makeTaperedTube(ringPts, 0.0028 * S, 14, 6, { closed: true }),
            matMetal
        );
        pullRing.position.set(cx, grenY, cellCenterZ);
        packSwayPivot.add(pullRing);

        // Hinged Top Flap Lid (Zeroed Rest Pose; openAmount sunk into lidOffset)
        const lidPivotName = c === 0 ? 'lid_pivot' : `flap_lid_${idxTag}_pivot`;
        const lidPivot = markNamedPart(mountPivotAtLocal(lidPivotName, packSwayPivot, [cx, bodyTopY, bodyBackZ + 0.004 * S], {
            role: 'pouch_lid',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-105, 0] },
            defaultOpenRatio: openAmount
        }));

        const lidOffset = makeOffsetGroup(lidPivot, `lid_open_offset_${idxTag}`, {
            rot: [-openAmount * 1.62, 0, 0],
            pos: [0, 0, 0]
        });
        if (c === 0) primaryLidOffset = lidOffset;

        // Top curved Cordura dome covering the cavity
        const lidCap = markNamedPart(makeMesh(
            `lid_top_cap_${idxTag}`,
            makeRoundedBox(L.cellW + 0.012 * S, L.lidThick, L.pouchD + 0.018 * S, 0.009 * S, 2, 2.4),
            matFabric
        ));
        lidCap.position.set(0, L.lidThick * 0.65, (L.pouchD + 0.008 * S) * 0.5);
        lidOffset.add(lidCap);

        // Top-down reinforcement strap & Velcro ID patch
        const topStrap = makeMesh(
            `lid_top_strap_${idxTag}`,
            makeRoundedBox(0.032 * S, 0.007 * S, L.pouchD + 0.014 * S, 0.003 * S, 2, 2.2),
            matWebbing
        );
        topStrap.position.set(0, L.lidThick * 1.25, (L.pouchD + 0.008 * S) * 0.5);
        lidOffset.add(topStrap);

        // Chamfered front overhanging storm flap tongue
        const tonguePts = [
            [-L.cellW * 0.48, 0],
            [L.cellW * 0.48, 0],
            [L.cellW * 0.36, -0.088 * S],
            [-L.cellW * 0.36, -0.088 * S]
        ];
        const frontTongue = makeMesh(
            `lid_front_tongue_${idxTag}`,
            makeBeveledExtrude(tonguePts, 0.014 * S, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 }),
            matFabric
        );
        frontTongue.position.set(0, L.lidThick * 0.35, L.pouchD + 0.009 * S);
        lidOffset.add(frontTongue);

        // Male buckle latch + vertical cinch webbing + high-contrast pull tab
        const maleBuckle = makeMesh(
            `lid_buckle_male_${idxTag}`,
            makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matPolymer
        );
        maleBuckle.position.set(0, -0.068 * S, L.pouchD + 0.018 * S);
        lidOffset.add(maleBuckle);

        const pullTab = makeMesh(
            `lid_pull_tab_${idxTag}`,
            makeRoundedBox(0.028 * S, 0.024 * S, 0.009 * S, 0.004 * S, 2, 2.4),
            matPullTab
        );
        pullTab.position.set(0, -0.094 * S, L.pouchD + 0.016 * S);
        lidOffset.add(pullTab);
    }

    // 3. Asymmetric Tactical Side Accents (Chem-light on +X, Carabiner on -X)
    const rightFlankX = L.totalCellW * 0.5;
    const leftFlankX = -L.totalCellW * 0.5;

    // Left flank nylon loop + metallic carabiner clip (always present for tactical silhouette)
    const leftLoop = makeMesh(
        'side_carabiner_loop',
        makeRoundedBox(0.014 * S, 0.026 * S, 0.022 * S, 0.004 * S, 2, 2.2),
        matWebbing
    );
    leftLoop.position.set(leftFlankX - 0.004 * S, cellCenterY + 0.034 * S, cellCenterZ);
    packSwayPivot.add(leftLoop);

    const binerPts = [
        [0, 0, 0], [-0.016 * S, -0.010 * S, 0], [-0.018 * S, -0.036 * S, 0],
        [-0.004 * S, -0.048 * S, 0], [0.006 * S, -0.034 * S, 0], [0.004 * S, -0.008 * S, 0]
    ];
    const carabiner = markNamedPart(makeMesh(
        'side_carabiner_clip',
        makeTaperedTube(binerPts, 0.0042 * S, 14, 8, { closed: true }),
        matMetal
    ));
    carabiner.position.set(leftFlankX - 0.010 * S, cellCenterY + 0.026 * S, cellCenterZ);
    packSwayPivot.add(carabiner);

    if (hasSideChemLight) {
        for (const [idx, ey] of [cellCenterY + 0.032 * S, cellCenterY - 0.028 * S].entries()) {
            const loop = makeMesh(
                `side_elastic_loop_${idx + 1}`,
                makeRoundedBox(0.028 * S, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.3),
                matPolymer
            );
            loop.position.set(rightFlankX + 0.008 * S, ey, cellCenterZ);
            packSwayPivot.add(loop);
        }

        const chemGeo = makeLatheProfile([
            [0, -0.068 * S],
            [L.rChem * 0.92, -0.064 * S],
            [L.rChem, -0.056 * S],
            [L.rChem, 0.052 * S],
            [L.rChem * 1.15, 0.058 * S],
            [L.rChem * 1.15, 0.070 * S],
            [L.rChem * 0.65, 0.076 * S],
            [0, 0.076 * S]
        ], 12);
        const chemStick = markNamedPart(makeMesh('side_chemlight_stick', chemGeo, matGlow, false));
        chemStick.position.set(rightFlankX + 0.014 * S, cellCenterY + 0.004 * S, cellCenterZ);
        packSwayPivot.add(chemStick);

        const chemCap = makeMesh(
            'side_chemlight_cap',
            makeRoundedBox(L.rChem * 2.4, 0.020 * S, L.rChem * 2.4, 0.004 * S, 2, 2.2),
            matPolymer
        );
        chemCap.position.set(rightFlankX + 0.014 * S, cellCenterY + 0.068 * S, cellCenterZ);
        packSwayPivot.add(chemCap);

        // Compact IR strobe housing + localized glow lens on upper right shoulder
        const irBase = makeMesh(
            'ir_strobe_housing',
            makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matPolymer
        );
        irBase.position.set(rightFlankX + 0.004 * S, cellCenterY + 0.068 * S, bodyBackZ + 0.010 * S);
        packSwayPivot.add(irBase);

        const irLensGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.006 * S, 0.005 * S], [0, 0.007 * S]
        ], 10);
        const irLens = makeMesh('ir_strobe_lens', irLensGeo, matGlow, false);
        irLens.rotation.x = Math.PI * 0.5;
        irLens.position.set(rightFlankX + 0.004 * S, cellCenterY + 0.068 * S, bodyBackZ + 0.016 * S);
        packSwayPivot.add(irLens);
    }

    // 4. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [pouchCells === 2 ? -(L.cellW + L.cellGap) * 0.5 : 0, cellCenterY + 0.012 * S, cellCenterZ], [0, 0, 0], {
        accepts: ['projectile', 'pickup', 'prop_small']
    });
    if (primaryLidOffset) {
        addSocket('top_stack', primaryLidOffset, [0, L.lidThick * 1.45, (L.pouchD + 0.008 * S) * 0.5], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addCollider({
        name: 'col_molle_plate',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.plateZ],
        halfExtents: [L.plateW * 0.5, L.plateH * 0.5, L.plateD * 0.65],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pouch_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, cellCenterY, cellCenterZ],
        halfExtents: [L.totalCellW * 0.54, L.pouchH * 0.56, L.pouchD * 0.58],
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