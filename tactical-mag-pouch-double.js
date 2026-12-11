// Asset: tactical_mag_pouch_double | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical Double 5.56 Magazine Pouch with MOLLE webbing, hinged Velcro flaps / open-top bungee mode, and sliding quick-draw magazine.
export const meta = {
    id: 'tactical_mag_pouch_double',
    name: 'Tactical Double Mag Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tactical', 'openable_flap', 'ammo_carrier'],
    sceneTags: ['tactical', 'military', 'ammo_quiver', 'mag_pouch', 'molle', 'wearable', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_od', options: ['ranger_od', 'coyote_tan', 'night_ops'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        pouchStyle: { type: 'select', group: 'structure', default: 'flapped', options: ['flapped', 'open_bungee'] },
        hasSideChemLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger OD Flapped',
            values: { colorway: 'ranger_od', strapMode: 'tucked', pouchStyle: 'flapped', hasSideChemLight: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Speed-Draw',
            values: { colorway: 'coyote_tan', strapMode: 'tucked', pouchStyle: 'open_bungee', hasSideChemLight: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Harness Rig',
            values: { colorway: 'coyote_tan', strapMode: 'worn', pouchStyle: 'flapped', hasSideChemLight: true, openAmount: 0.3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Ops Quick-Draw',
            values: { colorway: 'night_ops', strapMode: 'tucked', pouchStyle: 'flapped', hasSideChemLight: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bandolier Bungee',
            values: { colorway: 'night_ops', strapMode: 'worn', pouchStyle: 'open_bungee', hasSideChemLight: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_plate_carrier', 'rifle_stanag_mag_556', 'tactical_nvg_helmet', 'molle_utility_med_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_od', 'coyote_tan', 'night_ops'], 'ranger_od');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pouchStyle = pick(options.pouchStyle, ['flapped', 'open_bungee'], 'flapped');
    const hasSideChemLight = options.hasSideChemLight !== undefined ? Boolean(options.hasSideChemLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, strapMode, pouchStyle, hasSideChemLight, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_od: { cordura: '#4A5844', webbing: '#394534', polymer: '#2E333B', brass: '#D4A24C', steel: '#4B535E', glow: '#39FF88', patchBg: '#2F382B', patchInk: '#E2C285' },
        coyote_tan: { cordura: '#A88963', webbing: '#826748', polymer: '#3B3732', brass: '#D4A24C', steel: '#525964', glow: '#FF9E2C', patchBg: '#4A3C2C', patchInk: '#FFF6E5' },
        night_ops: { cordura: '#343A44', webbing: '#242830', polymer: '#1F232A', brass: '#C49A48', steel: '#636D7A', glow: '#00E5FF', patchBg: '#1B1F26', patchInk: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_od;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        pouchW: 0.244 * S,
        pouchH: 0.214 * S,
        pouchD: 0.088 * S,
        bayW: 0.104 * S,
        bayD: 0.068 * S,
        bayOffsetX: 0.058 * S,
        backPlateD: 0.016 * S,
        mountZ: 0.022 * S,
        swayY: 0.088 * S,
        magW: 0.078 * S,
        magH: 0.252 * S,
        magD: 0.044 * S,
        flapThick: 0.011 * S,
        rChem: 0.011 * S,
        rGrommet: 0.0085 * S,
        rSnap: 0.009 * S,
        rCord: 0.0042 * S,
        magLiftY: Math.max(0, openAmount - 0.15) * 0.098 * S
    });

    const matCordura = makeMat('mat_pouch_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_pouch_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.76, metalness: 0.03, microKind: 'woven_basket'
    });
    const matPolymer = makeMat('mat_mag_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.44, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_bungee_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.01, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chemlight_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_morale_patch_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.patchInk;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.65);
        ctx.lineTo(44, h * 0.32);
        ctx.lineTo(60, h * 0.65);
        ctx.lineTo(50, h * 0.65);
        ctx.lineTo(44, h * 0.50);
        ctx.lineTo(38, h * 0.65);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('5.56 NATO', 74, h * 0.44, w - 92);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('DUAL MAG · OP-02', 74, h * 0.74, w - 92);
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_od;
        if (matByName.mat_pouch_cordura) matByName.mat_pouch_cordura.color.set(p.cordura);
        if (matByName.mat_pouch_webbing) matByName.mat_pouch_webbing.color.set(p.webbing);
        if (matByName.mat_mag_polymer) matByName.mat_mag_polymer.color.set(p.polymer);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_hardware_steel) matByName.mat_hardware_steel.color.set(p.steel);
        if (matByName.mat_chemlight_glow) {
            matByName.mat_chemlight_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_chemlight_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_chemlight_glow, p.glow, 1.5);
        }
    });

    // ---- 1. Rear MOLLE Mounting Plate & Straps on animGroup (z >= 0) ----
    const mollePlate = markNamedPart(makeMesh(
        'molle_backplate',
        makeRoundedBox(L.pouchW * 0.94, L.pouchH * 0.96, L.backPlateD, 0.005 * S, 2, 2.4),
        matWebbing
    ));
    mollePlate.position.set(0, 0, L.backPlateD * 0.5 + 0.002 * S);
    animGroup.add(mollePlate);

    const strapXs = [-0.072 * S, 0, 0.072 * S];
    for (const [idx, sx] of strapXs.entries()) {
        const molleStrap = makeMesh(
            `molle_rear_strap_${idx + 1}`,
            makeRoundedBox(0.028 * S, L.pouchH * 0.90, 0.009 * S, 0.003 * S, 2, 2.3),
            matCordura
        );
        molleStrap.position.set(sx, 0, 0.0055 * S);
        animGroup.add(molleStrap);

        const snapBtn = makeMesh(
            `molle_snap_${idx + 1}`,
            makeLatheProfile([
                [0, 0], [L.rSnap, 0], [L.rSnap, 0.0035 * S], [L.rSnap * 0.72, 0.0055 * S], [0, 0.0055 * S]
            ], lodSeg(12, 8)),
            matBrass
        );
        snapBtn.rotation.x = -Math.PI * 0.5;
        snapBtn.position.set(sx, -L.pouchH * 0.36, 0.002 * S);
        animGroup.add(snapBtn);
    }

    for (const [idx, sgn] of [-1, 1].entries()) {
        const dRing = makeMesh(
            `molle_dring_${idx === 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [sgn * 0.088 * S, L.pouchH * 0.44, 0.014 * S],
                [sgn * 0.106 * S, L.pouchH * 0.50, 0.018 * S],
                [sgn * 0.074 * S, L.pouchH * 0.50, 0.018 * S],
                [sgn * 0.088 * S, L.pouchH * 0.44, 0.014 * S]
            ], 0.0042 * S, 10, 6),
            matSteel
        );
        animGroup.add(dRing);
    }

    if (strapMode === 'worn') {
        const harnessGeo = makeTorsoConformedStrap(
            clr,
            [-0.088 * S, L.pouchH * 0.46, 0.018 * S],
            [0.088 * S, -L.pouchH * 0.40, 0.018 * S],
            { mode: 'cross_chest', strapWidth: 0.036 * S, strapThick: 0.009 * S, clearance: 0.016 * S }
        );
        const harnessMesh = markNamedPart(makeMesh('tactical_harness_strap', harnessGeo, matWebbing));
        animGroup.add(harnessMesh);

        const qdBuckle = makeMesh(
            'harness_qd_buckle',
            makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matPolymer
        );
        qdBuckle.position.set(-0.088 * S, L.pouchH * 0.40, 0.020 * S);
        animGroup.add(qdBuckle);
    }

    // ---- 2. Main Pouch Sway Pivot ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.mountZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const bodyCenterY = -L.swayY;
    const bodyCenterZ = L.pouchD * 0.5;
    const bayTopY = bodyCenterY + L.pouchH * 0.5;
    const bayRearZ = 0.006 * S;
    const bayFrontZ = L.pouchD;

    const pouchBody = markNamedPart(makeMesh(
        'pouch_body_main',
        makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.014 * S, 3, 2.45),
        matCordura
    ));
    pouchBody.position.set(0, bodyCenterY, bodyCenterZ);
    packSwayPivot.add(pouchBody);

    // Recessed dual top magazine wells for crisp dark depth
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const wellRecess = makeMesh(
            `mag_well_recess_${tag}`,
            makeRecessedPanel(L.bayW, 0.022 * S, L.bayD, 0.008 * S, 0.014 * S, 0.003 * S, { upAxis: '+y' }),
            matWebbing
        );
        wellRecess.position.set(sgn * L.bayOffsetX, bayTopY - 0.005 * S, bodyCenterZ + 0.002 * S);
        packSwayPivot.add(wellRecess);

        const grommet = makeMesh(
            `drain_grommet_${tag}`,
            makeLatheProfile([
                [0, 0], [L.rGrommet, 0], [L.rGrommet, 0.005 * S], [L.rGrommet * 0.55, 0.006 * S], [0, 0.003 * S]
            ], lodSeg(12, 8)),
            matBrass
        );
        grommet.rotation.x = Math.PI;
        grommet.position.set(sgn * L.bayOffsetX, bodyCenterY - L.pouchH * 0.5 + 0.001 * S, bodyCenterZ);
        packSwayPivot.add(grommet);
    }

    const centerDivider = makeMesh(
        'pouch_center_divider',
        makeRoundedBox(0.014 * S, L.pouchH * 0.96, L.pouchD + 0.008 * S, 0.004 * S, 2, 2.3),
        matWebbing
    );
    centerDivider.position.set(0, bodyCenterY, bodyCenterZ + 0.002 * S);
    packSwayPivot.add(centerDivider);

    // Front 3-row PALS webbing strips + vertical bar-tacks
    const palsYs = [bodyCenterY - 0.058 * S, bodyCenterY - 0.004 * S, bodyCenterY + 0.050 * S];
    for (const [rIdx, py] of palsYs.entries()) {
        const strip = makeMesh(
            `front_pals_row_${rIdx + 1}`,
            makeRoundedBox(L.pouchW * 0.96, 0.026 * S, 0.009 * S, 0.003 * S, 2, 2.3),
            matWebbing
        );
        strip.position.set(0, py, bayFrontZ + 0.003 * S);
        packSwayPivot.add(strip);

        for (const [bIdx, bx] of [-0.092 * S, -0.032 * S, 0.032 * S, 0.092 * S].entries()) {
            const tack = makeMesh(
                `pals_bartack_${rIdx + 1}_${bIdx + 1}`,
                makeRoundedBox(0.006 * S, 0.028 * S, 0.004 * S, 0.0015 * S, 1, 2.2),
                matPolymer
            );
            tack.position.set(bx, py, bayFrontZ + 0.007 * S);
            packSwayPivot.add(tack);
        }
    }

    // Front Velcro loop field + 5.56 NATO morale patch decal
    const patchHost = markNamedPart(makeMesh(
        'velcro_patch_panel',
        makeRoundedBox(0.118 * S, 0.054 * S, 0.008 * S, 0.003 * S, 2, 2.2),
        matPolymer
    ));
    patchHost.position.set(-0.044 * S, bodyCenterY - 0.031 * S, bayFrontZ + 0.008 * S);
    packSwayPivot.add(patchHost);

    mountSurfaceDecal('morale_patch_graphic', patchHost, matPatchDecal, [0.106 * S, 0.046 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Side compression elastic bands
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideBand = makeMesh(
            `side_elastic_band_${idx === 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.009 * S, 0.044 * S, L.pouchD * 0.78, 0.003 * S, 2, 2.3),
            matRubber
        );
        sideBand.position.set(sgn * (L.pouchW * 0.5 + 0.003 * S), bodyCenterY - 0.012 * S, bodyCenterZ);
        packSwayPivot.add(sideBand);
    }

    // Hero Asymmetry: Left side chem-light glowstick & right side tactical carabiner
    if (hasSideChemLight) {
        const chemGroup = makeGroup('side_chemlight_assembly');
        chemGroup.position.set(-(L.pouchW * 0.5 + 0.014 * S), bodyCenterY + 0.012 * S, bodyCenterZ + 0.006 * S);
        chemGroup.rotation.z = 0.04;
        packSwayPivot.add(chemGroup);

        const chemTube = markNamedPart(makeMesh(
            'chemlight_tube',
            makeLatheProfile([
                [0, -0.068 * S], [L.rChem * 0.85, -0.066 * S], [L.rChem, -0.056 * S],
                [L.rChem, 0.048 * S], [L.rChem * 0.82, 0.056 * S], [0, 0.056 * S]
            ], lodSeg(12, 8)),
            matGlow,
            false
        ));
        const chemCap = makeMesh(
            'chemlight_cap',
            makeLatheProfile([
                [0, 0.052 * S], [L.rChem * 1.15, 0.052 * S], [L.rChem * 1.15, 0.072 * S], [0, 0.074 * S]
            ], lodSeg(10, 8)),
            matPolymer
        );
        const chemHook = makeMesh(
            'chemlight_hook',
            makeTaperedTube([
                [0, 0.072 * S, 0], [0, 0.088 * S, 0.006 * S], [0, 0.082 * S, 0.014 * S]
            ], 0.0028 * S, 8, 6),
            matPolymer
        );
        chemGroup.add(chemTube, chemCap, chemHook);

        const carabiner = makeMesh(
            'side_carabiner',
            makeTaperedTube([
                [L.pouchW * 0.5 + 0.004 * S, bodyCenterY + 0.022 * S, bodyCenterZ + 0.006 * S],
                [L.pouchW * 0.5 + 0.028 * S, bodyCenterY + 0.014 * S, bodyCenterZ + 0.010 * S],
                [L.pouchW * 0.5 + 0.024 * S, bodyCenterY - 0.036 * S, bodyCenterZ + 0.006 * S],
                [L.pouchW * 0.5 + 0.004 * S, bodyCenterY - 0.030 * S, bodyCenterZ + 0.004 * S],
                [L.pouchW * 0.5 + 0.004 * S, bodyCenterY + 0.022 * S, bodyCenterZ + 0.006 * S]
            ], 0.0048 * S, 14, 6),
            matSteel
        );
        packSwayPivot.add(carabiner);
    }

    // ---- 3. Curved 5.56 Rifle Magazine Builder (Left seated, Right sliding quick-draw) ----
    const buildMagazine = (prefix, parentNode, originXYZ) => {
        const magGrp = makeGroup(`${prefix}_group`);
        magGrp.position.set(originXYZ[0], originXYZ[1], originXYZ[2]);
        parentNode.add(magGrp);

        // Curved STANAG profile extruded along X (width = L.magW)
        const magPts = [
            [-L.magD * 0.5, -L.magH * 0.48],
            [L.magD * 0.5, -L.magH * 0.48],
            [L.magD * 0.54, 0],
            [L.magD * 0.46, L.magH * 0.46],
            [-L.magD * 0.54, L.magH * 0.46],
            [-L.magD * 0.46, 0]
        ];
        const magBody = markNamedPart(makeMesh(
            `${prefix}_body`,
            makeBeveledExtrude(magPts, L.magW, 0.004 * S, { axis: 'x', bevelSegments: 2 }),
            matPolymer
        ));
        magGrp.add(magBody);

        // Tactical grip ribs along magazine sides
        for (const [rIdx, ry] of [L.magH * 0.14, L.magH * 0.28].entries()) {
            const rib = makeMesh(
                `${prefix}_rib_${rIdx + 1}`,
                makeRoundedBox(L.magW + 0.007 * S, 0.011 * S, L.magD * 0.88, 0.0025 * S, 1, 2.2),
                matWebbing
            );
            rib.position.set(0, ry, 0);
            magGrp.add(rib);
        }

        // Top feed lips + twin visible brass 5.56 rounds
        const feedCollar = makeMesh(
            `${prefix}_feed_collar`,
            makeRoundedBox(L.magW * 0.88, 0.014 * S, L.magD * 0.84, 0.003 * S, 1, 2.2),
            matSteel
        );
        feedCollar.position.set(0, L.magH * 0.46, 0);
        magGrp.add(feedCollar);

        for (const [cIdx, cx] of [-0.012 * S, 0.012 * S].entries()) {
            const round = makeMesh(
                `${prefix}_brass_round_${cIdx + 1}`,
                makeLatheProfile([
                    [0, -0.020 * S], [0.0068 * S, -0.020 * S], [0.0068 * S, 0.008 * S],
                    [0.0044 * S, 0.016 * S], [0, 0.024 * S]
                ], lodSeg(10, 8)),
                matBrass
            );
            round.rotation.x = Math.PI * 0.5;
            round.position.set(cx, L.magH * 0.478 + (cIdx * 0.003 * S), 0.004 * S);
            magGrp.add(round);
        }

        // Small glowing tritium witness dot on upper mag face
        const witnessDot = makeMesh(
            `${prefix}_witness_dot`,
            makeRoundedBox(0.012 * S, 0.008 * S, 0.004 * S, 0.0015 * S, 1, 2.2),
            matGlow,
            false
        );
        witnessDot.position.set(0, L.magH * 0.36, L.magD * 0.51);
        magGrp.add(witnessDot);

        return magGrp;
    };

    const magRestY = bayTopY - L.magH * 0.39;
    buildMagazine('mag_l', packSwayPivot, [-L.bayOffsetX, magRestY, bodyCenterZ + 0.002 * S]);

    // Right magazine on prismatic slide pivot for quick-draw articulation
    const magRSlidePivot = markNamedPart(mountPivotAtLocal('mag_r_slide_pivot', packSwayPivot, [L.bayOffsetX, magRestY, bodyCenterZ + 0.002 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.12 * S] }, defaultOpenRatio: openAmount
    }));
    const magRSlideOffset = makeOffsetGroup(magRSlidePivot, 'mag_r_slide_offset', [0, 0, 0], [0, L.magLiftY, 0]);
    buildMagazine('mag_r', magRSlideOffset, [0, 0, 0]);

    // ---- 4. Hinged Velcro Flaps OR Open-Top Shock-Cord Bungee Retention ----
    const flapHingeY = bayTopY + 0.036 * S;
    const flapHingeZ = bayRearZ + 0.004 * S;

    const buildBayFlap = (pivotName, bayX, openAngleRad) => {
        const pivot = markNamedPart(mountPivotAtLocal(pivotName, packSwayPivot, [bayX, flapHingeY, flapHingeZ], {
            role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
        }));
        const flapOffset = makeOffsetGroup(pivot, `${pivotName}_offset`, { rot: [-openAngleRad, 0, 0] });

        if (pouchStyle === 'flapped') {
            const flapDepth = L.pouchD + 0.008 * S;
            const flapTop = markNamedPart(makeMesh(
                `${pivotName}_top`,
                makeRoundedBox(L.bayW * 1.02, L.flapThick, flapDepth, 0.004 * S, 2, 2.4),
                matCordura
            ));
            flapTop.position.set(0, 0.004 * S, flapDepth * 0.5 - 0.004 * S);
            flapOffset.add(flapTop);

            const flapFrontDrop = makeMesh(
                `${pivotName}_front_drop`,
                makeRoundedBox(L.bayW * 0.98, 0.098 * S, L.flapThick, 0.004 * S, 2, 2.4),
                matCordura
            );
            flapFrontDrop.position.set(0, -0.044 * S, flapDepth - 0.004 * S);
            flapOffset.add(flapFrontDrop);

            const pullTab = makeMesh(
                `${pivotName}_pull_tab`,
                makeRoundedBox(0.036 * S, 0.024 * S, 0.010 * S, 0.004 * S, 2, 2.3),
                matRubber
            );
            pullTab.position.set(0, -0.096 * S, flapDepth + 0.002 * S);
            flapOffset.add(pullTab);

            const velcroTrim = makeMesh(
                `${pivotName}_velcro_trim`,
                makeRoundedBox(L.bayW * 0.78, 0.018 * S, 0.005 * S, 0.002 * S, 1, 2.2),
                matWebbing
            );
            velcroTrim.position.set(0, -0.072 * S, flapDepth + 0.004 * S);
            flapOffset.add(velcroTrim);
        } else {
            // Open-top speed-draw shock-cord retention arch + Hypalon pull-tab
            const cordArch = markNamedPart(makeMesh(
                `${pivotName}_bungee_cord`,
                makeTaperedTube([
                    [-0.028 * S, -0.032 * S, 0],
                    [-0.020 * S, 0.010 * S, L.pouchD * 0.45],
                    [0, 0.016 * S, L.pouchD * 0.62],
                    [0.020 * S, 0.010 * S, L.pouchD * 0.45],
                    [0.028 * S, -0.032 * S, 0]
                ], L.rCord, 14, 6),
                matRubber
            ));
            flapOffset.add(cordArch);

            const bungeeTab = makeMesh(
                `${pivotName}_bungee_tab`,
                makeRoundedBox(0.038 * S, 0.016 * S, 0.028 * S, 0.004 * S, 2, 2.3),
                matPolymer
            );
            bungeeTab.position.set(0, 0.016 * S, L.pouchD * 0.62);
            flapOffset.add(bungeeTab);
        }
        return { pivot, flapOffset };
    };

    const openAngleL = Math.min(1.0, openAmount * 1.25) * (Math.PI * 0.46);
    const openAngleR = Math.min(1.0, openAmount * 1.48) * (Math.PI * 0.56);
    buildBayFlap('lid_pivot', -L.bayOffsetX, openAngleL);
    buildBayFlap('flap_r_pivot', L.bayOffsetX, openAngleR);

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('ammo_draw_r', magRSlideOffset, [0, L.magH * 0.49, 0], [0, 0, 0], { accepts: ['projectile', 'prop_small'] });
    addSocket('side_clip', packSwayPivot, [L.pouchW * 0.5 + 0.026 * S, bodyCenterY - 0.032 * S, bodyCenterZ + 0.006 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pouchBody, { name: 'col_pouch_main', type: 'box', parentNode: packSwayPivot, layer: 'equipment' });
    addCollider({
        name: 'col_molle_back', type: 'box', parentNode: animGroup,
        center: [0, 0, L.backPlateD * 0.5], halfExtents: [L.pouchW * 0.48, L.pouchH * 0.48, L.backPlateD * 0.55],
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