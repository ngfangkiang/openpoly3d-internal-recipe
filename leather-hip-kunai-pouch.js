// Asset: leather_hip_kunai_pouch | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Hip-mounted shinobi leather kunai pouch with hinged flap, recessed divider bay, kunai bundle & asymmetric smoke-bomb holster.

export const meta = {
    id: 'leather_hip_kunai_pouch',
    name: 'Leather Hip Kunai Pouch',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_hip', 'openable_flap', 'ammo_draw'],
    sceneTags: ['shinobi', 'kunai', 'pouch', 'wearable', 'feudal_japan', 'ranger_assassin'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'shadow_hide',
            options: ['shadow_hide', 'crimson_kunoichi', 'obsidian_anbu']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        kunaiCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasSmokeBomb: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shadow Shinobi',
            values: { colorway: 'shadow_hide', fitClearance: 1.0, kunaiCount: 3, hasSmokeBomb: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Single-Blade',
            values: { colorway: 'shadow_hide', fitClearance: 0.9, kunaiCount: 1, hasSmokeBomb: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Full Kit',
            values: { colorway: 'crimson_kunoichi', fitClearance: 1.15, kunaiCount: 4, hasSmokeBomb: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Anbu Night Seal',
            values: { colorway: 'obsidian_anbu', fitClearance: 1.05, kunaiCount: 3, hasSmokeBomb: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Draw Twin',
            values: { colorway: 'crimson_kunoichi', fitClearance: 1.0, kunaiCount: 2, hasSmokeBomb: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shinobi_throwing_kunai', 'iron_forehead_protector', 'bamboo_smoke_bomb', 'shadow_ninja_scarf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_hide', 'crimson_kunoichi', 'obsidian_anbu'], 'shadow_hide');
    const fitClearance = clamp(options.fitClearance, 0.85, 1.2, 1.0);
    const kunaiCount = clampInt(options.kunaiCount, 1, 4, 3);
    const hasSmokeBomb = options.hasSmokeBomb !== undefined ? Boolean(options.hasSmokeBomb) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, kunaiCount, hasSmokeBomb, openAmount, nightMode, scale: S });

    const PALETTES = {
        shadow_hide: {
            leather: '#5A3A22',
            trim: '#3B2516',
            cloth: '#E8DFCF',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            bomb: '#3A414A',
            glow: '#FF9E2C'
        },
        crimson_kunoichi: {
            leather: '#78262E',
            trim: '#42161B',
            cloth: '#FFF6E5',
            steel: '#C4CFD9',
            brass: '#DCA94F',
            bomb: '#363C45',
            glow: '#FF3B6B'
        },
        obsidian_anbu: {
            leather: '#2E333B',
            trim: '#1E2228',
            cloth: '#C93B4B',
            steel: '#B0BDC9',
            brass: '#C89B4B',
            bomb: '#272C33',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.shadow_hide;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        fitClearance,
        kunaiCount,
        mountClearZ: Math.max(0.018 * S, (clr.mountZ || 0.018) * S * 0.35 * fitClearance),
        backplateW: 0.205 * S,
        backplateH: 0.265 * S,
        backplateT: 0.014 * S,
        pouchW: (0.155 + (kunaiCount - 1) * 0.018) * S,
        pouchH: 0.195 * S,
        pouchD: 0.072 * S,
        wallThick: 0.014 * S,
        recessDepth: 0.125 * S,
        pouchCenterY: -0.025 * S,
        swayPivotY: 0.075 * S,
        flapH: 0.105 * S,
        flapThick: 0.014 * S,
        rRivet: 0.0065 * S,
        rRing: 0.0165 * S,
        rRingTube: 0.0042 * S,
        rBomb: 0.036 * S,
        rScroll: 0.016 * S,
        openAngleRad: openAmount * THREE.MathUtils.degToRad(82)
    });

    const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_pouch_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.68,
        metalness: 0.05,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matCloth = makeMat('mat_kunai_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matSteel = makeMat('mat_kunai_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pouch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.30,
        metalness: 0.55,
        hdrMetalness: 0.88
    });
    const matBomb = makeMat('mat_smoke_ceramic', 'stone_mineral', {
        color: pal.bomb,
        roughness: 0.84,
        metalness: 0.05,
        microKind: 'stone'
    });
    const matGlow = makeMat('mat_seal_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_shinobi_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1B11';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B85C';
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((i * Math.PI) / 2 + Math.PI / 4);
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.68);
            ctx.lineTo(rad * 0.16, -rad * 0.18);
            ctx.lineTo(0, -rad * 0.06);
            ctx.lineTo(-rad * 0.16, -rad * 0.18);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#2B1B11';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.42
    });

    const matTalismanDecal = makeCanvasDecal('mat_ofuda_seal', (ctx, w, h) => {
        ctx.fillStyle = '#F5E7C6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B82E3A';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.fillStyle = '#241B19';
        ctx.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('忍', w * 0.5, h * 0.30, w * 0.65);
        ctx.fillStyle = '#B82E3A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.58, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F5E7C6';
        ctx.fillRect(w * 0.44, h * 0.52, w * 0.12, h * 0.12);
        ctx.strokeStyle = '#241B19';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.80);
        ctx.lineTo(w * 0.74, h * 0.80);
        ctx.stroke();
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.82,
        metalness: 0.02,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_hide;
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_pouch_trim) matByName.mat_pouch_trim.color.set(p.trim);
        if (matByName.mat_kunai_cloth) matByName.mat_kunai_cloth.color.set(p.cloth);
        if (matByName.mat_kunai_steel) matByName.mat_kunai_steel.color.set(p.steel);
        if (matByName.mat_pouch_brass) matByName.mat_pouch_brass.color.set(p.brass);
        if (matByName.mat_smoke_ceramic) matByName.mat_smoke_ceramic.color.set(p.bomb);
        if (matByName.mat_seal_glow) {
            matByName.mat_seal_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_seal_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_seal_glow, p.glow, 1.45);
        }
        if (matByName.mat_ofuda_seal) {
            setDayEmissive(matByName.mat_ofuda_seal, '#000000', 0.0);
            setNightEmissive(matByName.mat_ofuda_seal, p.glow, 0.55);
        }
    });

    // 1. Stationary Hip Mount Backplate & Belt Harness (on animGroup, mounting face at z = 0 facing -Z)
    const mountGroup = markNamedPart(makeGroup('hip_mount_harness'));
    animGroup.add(mountGroup);

    const backplateGeo = makeCurvedPatch(L.backplateW, L.backplateH, L.backplateT, 0.018 * S, 0.008 * S, { segX: 10, segY: 8, oval: 0.35 });
    const backplateMesh = markNamedPart(makeMesh('hip_backplate', backplateGeo, matTrim));
    backplateMesh.position.set(0, L.pouchCenterY + 0.015 * S, L.mountClearZ);
    mountGroup.add(backplateMesh);

    const beltLoopSpacingX = L.backplateW * 0.28;
    const beltLoopY = L.swayPivotY + 0.036 * S;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const loopStrap = makeMesh(
            `belt_loop_${tag}`,
            makeRoundedBox(0.034 * S, 0.088 * S, 0.026 * S, 0.007 * S, 2, 2.4),
            matLeather
        );
        loopStrap.position.set(sgn * beltLoopSpacingX, beltLoopY, L.mountClearZ - 0.006 * S);
        mountGroup.add(loopStrap);

        const rearKeeper = makeMesh(
            `belt_loop_keeper_${tag}`,
            makeRoundedBox(0.042 * S, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.4),
            matBrass
        );
        rearKeeper.position.set(sgn * beltLoopSpacingX, beltLoopY - 0.024 * S, L.mountClearZ - 0.006 * S);
        mountGroup.add(rearKeeper);

        for (const rY of [-0.032 * S, 0.028 * S]) {
            const rivet = makeMesh(
                `back_rivet_${tag}_${rY > 0 ? 'top' : 'bot'}`,
                makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.005 * S], [0, 0.0065 * S]], 10),
                matBrass
            );
            rivet.rotation.x = -Math.PI * 0.5;
            rivet.position.set(sgn * beltLoopSpacingX, beltLoopY + rY, L.mountClearZ - 0.019 * S);
            mountGroup.add(rivet);
        }
    }

    const thighStrapPts = [
        [-L.backplateW * 0.46, L.pouchCenterY - 0.075 * S, L.mountClearZ + 0.004 * S],
        [-L.backplateW * 0.54, L.pouchCenterY - 0.082 * S, L.mountClearZ - 0.024 * S],
        [0, L.pouchCenterY - 0.086 * S, L.mountClearZ - 0.044 * S],
        [L.backplateW * 0.54, L.pouchCenterY - 0.082 * S, L.mountClearZ - 0.024 * S],
        [L.backplateW * 0.46, L.pouchCenterY - 0.075 * S, L.mountClearZ + 0.004 * S]
    ];
    const thighStrap = markNamedPart(makeMesh(
        'thigh_cinch_strap',
        makeTaperedTube(thighStrapPts, [0.013 * S, 0.013 * S], 16, 8, { profile: 'strap', aspect: 0.38, normalHint: [0, 1, 0] }),
        matTrim
    ));
    mountGroup.add(thighStrap);

    const sideBuckle = makeMesh('thigh_strap_buckle', makeRoundedBox(0.022 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), matBrass);
    sideBuckle.position.set(-L.backplateW * 0.48, L.pouchCenterY - 0.078 * S, L.mountClearZ - 0.008 * S);
    sideBuckle.rotation.y = -0.35;
    mountGroup.add(sideBuckle);

    // 2. Articulated Pouch Body Pivot (pack_sway_pivot)
    const swayPivotZ = L.mountClearZ + L.backplateT * 0.45;
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, swayPivotZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const localPouchY = L.pouchCenterY - L.swayPivotY;
    const localPouchZ = L.pouchD * 0.5 + 0.004 * S;

    const pouchBodyGeo = makeRecessedPanel(
        L.pouchW,
        L.pouchH,
        L.pouchD,
        L.wallThick,
        L.recessDepth,
        0.012 * S,
        { upAxis: '+y' }
    );
    const pouchBodyMesh = markNamedPart(makeMesh('kunai_pouch_body', pouchBodyGeo, matLeather));
    pouchBodyMesh.position.set(0, localPouchY, localPouchZ);
    packSwayPivot.add(pouchBodyMesh);

    const bootCap = markNamedPart(makeMesh(
        'pouch_bottom_boot',
        makeRoundedBox(L.pouchW + 0.012 * S, 0.044 * S, L.pouchD + 0.012 * S, 0.014 * S, 2, 2.5, 1.05),
        matTrim
    ));
    bootCap.position.set(0, localPouchY - L.pouchH * 0.5 + 0.018 * S, localPouchZ);
    packSwayPivot.add(bootCap);

    const frontStrapBand = makeMesh(
        'pouch_front_cinch_band',
        makeRoundedBox(L.pouchW + 0.010 * S, 0.026 * S, L.pouchD + 0.010 * S, 0.007 * S, 2, 2.4),
        matTrim
    );
    frontStrapBand.position.set(0, localPouchY - 0.012 * S, localPouchZ);
    packSwayPivot.add(frontStrapBand);

    const keeperLoop = makeMesh(
        'front_buckle_keeper',
        makeRoundedBox(0.042 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matBrass
    );
    keeperLoop.position.set(0, localPouchY - 0.012 * S, localPouchZ + L.pouchD * 0.5 + 0.008 * S);
    packSwayPivot.add(keeperLoop);

    const claspPin = makeMesh(
        'front_clasp_stud',
        makeLatheProfile([[0, 0], [0.008 * S, 0], [0.009 * S, 0.007 * S], [0.006 * S, 0.012 * S], [0, 0.013 * S]], 10),
        matBrass
    );
    claspPin.rotation.x = Math.PI * 0.5;
    claspPin.position.set(0, localPouchY - 0.012 * S, localPouchZ + L.pouchD * 0.5 + 0.012 * S);
    packSwayPivot.add(claspPin);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const weltPts = [
            [sgn * (L.pouchW * 0.5 + 0.003 * S), localPouchY - L.pouchH * 0.42, localPouchZ + L.pouchD * 0.16],
            [sgn * (L.pouchW * 0.5 + 0.005 * S), localPouchY, localPouchZ + L.pouchD * 0.18],
            [sgn * (L.pouchW * 0.5 + 0.003 * S), localPouchY + L.pouchH * 0.44, localPouchZ + L.pouchD * 0.16]
        ];
        packSwayPivot.add(makeMesh(`pouch_side_welt_${tag}`, makeTaperedTube(weltPts, [0.007 * S, 0.007 * S], 10, 6), matTrim));

        const cornerStud = makeMesh(
            `boot_corner_stud_${tag}`,
            makeLatheProfile([[0, 0], [L.rRivet * 1.1, 0], [L.rRivet * 0.9, 0.006 * S], [0, 0.008 * S]], 10),
            matBrass
        );
        cornerStud.rotation.x = Math.PI * 0.5;
        cornerStud.position.set(sgn * (L.pouchW * 0.36), localPouchY - L.pouchH * 0.5 + 0.022 * S, localPouchZ + L.pouchD * 0.5 + 0.005 * S);
        packSwayPivot.add(cornerStud);
    }

    // Internal leather slot dividers inside recessed top bay
    const innerSpanW = L.pouchW - L.wallThick * 2.2;
    if (kunaiCount > 1) {
        for (let i = 1; i < kunaiCount; i++) {
            const divX = -innerSpanW * 0.5 + (innerSpanW * i) / kunaiCount;
            const divider = makeMesh(
                `pouch_slot_divider_${i}`,
                makeRoundedBox(0.006 * S, L.recessDepth * 0.78, L.pouchD - L.wallThick * 2.1, 0.0025 * S, 2, 2.2),
                matTrim
            );
            divider.position.set(divX, localPouchY + L.pouchH * 0.5 - L.recessDepth * 0.42, localPouchZ);
            packSwayPivot.add(divider);
        }
    }

    // 3. Articulated Hinged Leather Flap (flap_lid_pivot -> flap_lid_open_offset)
    const flapHingeY = localPouchY + L.pouchH * 0.5;
    const flapHingeZ = localPouchZ - L.pouchD * 0.5 + 0.006 * S;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, flapHingeY, flapHingeZ], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapOpenOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_open_offset', { rot: [-L.openAngleRad, 0, 0] });

    const flapCrown = makeMesh(
        'flap_top_crown',
        makeRoundedBox(L.pouchW + 0.010 * S, L.flapThick, L.pouchD + 0.014 * S, 0.006 * S, 2, 2.4),
        matLeather
    );
    flapCrown.position.set(0, L.flapThick * 0.45, (L.pouchD + 0.006 * S) * 0.5);
    flapOpenOffset.add(flapCrown);

    const flapFrontGeo = makeRoundedBox(L.pouchW + 0.008 * S, L.flapH, L.flapThick, 0.006 * S, 2, 2.5, 1.12);
    const flapFrontMesh = markNamedPart(makeMesh('flap_front_shield', flapFrontGeo, matLeather));
    flapFrontMesh.position.set(0, -L.flapH * 0.46, L.pouchD + 0.009 * S);
    flapOpenOffset.add(flapFrontMesh);

    const flapTongue = makeMesh(
        'flap_clasp_tongue',
        makeRoundedBox(0.036 * S, 0.056 * S, 0.012 * S, 0.005 * S, 2, 2.4, 1.18),
        matTrim
    );
    flapTongue.position.set(0, -L.flapH * 0.88, L.pouchD + 0.014 * S);
    flapOpenOffset.add(flapTongue);

    const flapTipCap = makeMesh(
        'flap_brass_tip',
        makeRoundedBox(0.030 * S, 0.016 * S, 0.015 * S, 0.004 * S, 2, 2.4),
        matBrass
    );
    flapTipCap.position.set(0, -L.flapH * 1.10, L.pouchD + 0.014 * S);
    flapOpenOffset.add(flapTipCap);

    mountSurfaceDecal('flap_clan_crest_decal', flapFrontMesh, matCrestDecal, [0.056 * S, 0.056 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.006 * S],
        parent: flapOpenOffset
    });

    // 4. Kunai Bundle Pivot (arrow_bundle_pivot)
    const bundlePivotY = localPouchY + L.pouchH * 0.5 - 0.032 * S;
    const arrowBundlePivot = markNamedPart(mountPivotAtLocal('arrow_bundle_pivot', packSwayPivot, [0, bundlePivotY, localPouchZ], {
        role: 'ammo_bundle',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const bladeGeo = makeDiamondBlade(0.115 * S, 0.012 * S, 0.022 * S, 0.006 * S, 0.72);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.011 * S, 0.006 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const gripGeo = makeRoundedBox(0.016 * S, 0.068 * S, 0.013 * S, 0.0045 * S, 2, 2.3);
    const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 8, 16);

    for (let i = 0; i < kunaiCount; i++) {
        const t = kunaiCount === 1 ? 0 : (i / (kunaiCount - 1)) * 2 - 1;
        const kX = t * (innerSpanW * 0.34);
        const kZ = (i % 2 === 0 ? -0.004 : 0.004) * S;
        const kGroup = makeGroup(`kunai_unit_${i + 1}`);
        kGroup.position.set(kX, 0, kZ);
        kGroup.rotation.set(
            (rand() - 0.5) * 0.05,
            (rand() - 0.5) * 0.12,
            -t * 0.09 + (rand() - 0.5) * 0.04
        );
        arrowBundlePivot.add(kGroup);

        const blade = makeMesh(`kunai_blade_${i + 1}`, bladeGeo, matSteel);
        blade.rotation.z = Math.PI;
        blade.position.set(0, 0.012 * S, 0);
        kGroup.add(blade);

        const ferrule = makeMesh(`kunai_ferrule_${i + 1}`, ferruleGeo, matBrass);
        ferrule.position.set(0, 0.010 * S, 0);
        kGroup.add(ferrule);

        const grip = makeMesh(`kunai_grip_${i + 1}`, gripGeo, matCloth);
        grip.position.set(0, 0.052 * S, 0);
        kGroup.add(grip);

        for (let b = 0; b < 3; b++) {
            const wrapBand = makeMesh(
                `kunai_wrap_${i + 1}_${b + 1}`,
                makeRoundedBox(0.019 * S, 0.009 * S, 0.016 * S, 0.003 * S, 2, 2.2),
                b === 1 ? matTrim : matCloth
            );
            wrapBand.position.set(0, (0.032 + b * 0.020) * S, 0);
            wrapBand.rotation.z = b % 2 === 0 ? 0.14 : -0.14;
            kGroup.add(wrapBand);
        }

        const ring = makeMesh(`kunai_pommel_ring_${i + 1}`, ringGeo, matSteel);
        ring.position.set(0, 0.096 * S, 0);
        kGroup.add(ring);

        if (i === 0) {
            const sealBead = makeMesh(
                'kunai_spirit_bead',
                makeLatheProfile([[0, -0.008 * S], [0.008 * S, 0], [0, 0.008 * S]], 10),
                matGlow,
                false
            );
            sealBead.position.set(0, 0.096 * S + L.rRing * 0.85, 0.004 * S);
            kGroup.add(sealBead);
        }
    }

    // 5. Asymmetric Side Smoke-Bomb Holster & Ofuda Talisman Scroll (hasSmokeBomb)
    if (hasSmokeBomb) {
        const sideX = L.pouchW * 0.5 + L.rBomb * 0.92;
        const sideY = localPouchY - 0.015 * S;
        const sideZ = localPouchZ + 0.004 * S;

        const sideHolster = markNamedPart(makeMesh(
            'smoke_bomb_holster_cup',
            makeRoundedBox(L.rBomb * 2.15, L.rBomb * 1.65, L.rBomb * 2.15, 0.012 * S, 2, 2.4),
            matTrim
        ));
        sideHolster.position.set(sideX, sideY - L.rBomb * 0.35, sideZ);
        packSwayPivot.add(sideHolster);

        const holsterStrap = makeMesh(
            'smoke_bomb_retainer_band',
            makeRoundedBox(L.rBomb * 2.32, 0.016 * S, L.rBomb * 2.28, 0.005 * S, 2, 2.4),
            matBrass
        );
        holsterStrap.position.set(sideX, sideY + L.rBomb * 0.15, sideZ);
        packSwayPivot.add(holsterStrap);

        const bombSphere = markNamedPart(makeMesh(
            'ceramic_smoke_bomb',
            makeLatheProfile([
                [0, -L.rBomb],
                [L.rBomb * 0.72, -L.rBomb * 0.74],
                [L.rBomb, 0],
                [L.rBomb * 0.76, L.rBomb * 0.72],
                [L.rBomb * 0.32, L.rBomb * 0.98],
                [0, L.rBomb * 1.02]
            ], 14),
            matBomb
        ));
        bombSphere.position.set(sideX, sideY + L.rBomb * 0.25, sideZ);
        packSwayPivot.add(bombSphere);

        const fuseCollar = makeMesh(
            'smoke_bomb_fuse_collar',
            makeLatheProfile([[0, 0], [0.011 * S, 0], [0.010 * S, 0.010 * S], [0, 0.010 * S]], 10),
            matBrass
        );
        fuseCollar.position.set(sideX, sideY + L.rBomb * 1.22, sideZ);
        packSwayPivot.add(fuseCollar);

        const fuseEmber = makeMesh(
            'smoke_bomb_fuse_ember',
            makeLatheProfile([[0, 0], [0.006 * S, 0.004 * S], [0.007 * S, 0.014 * S], [0, 0.018 * S]], 10),
            matGlow,
            false
        );
        fuseEmber.position.set(sideX, sideY + L.rBomb * 1.30, sideZ);
        packSwayPivot.add(fuseEmber);

        // Rolled field scroll + ofuda seal tucked on the opposite (-X) flank
        const scrollX = -(L.pouchW * 0.5 + L.rScroll * 0.85);
        const scrollY = localPouchY + 0.018 * S;
        const scrollMesh = markNamedPart(makeMesh(
            'shinobi_field_scroll',
            makeLatheProfile([
                [0, -0.056 * S],
                [L.rScroll * 0.85, -0.056 * S],
                [L.rScroll, -0.048 * S],
                [L.rScroll, 0.048 * S],
                [L.rScroll * 0.85, 0.056 * S],
                [0, 0.056 * S]
            ], 12),
            matCloth
        ));
        scrollMesh.position.set(scrollX, scrollY, localPouchZ - 0.002 * S);
        scrollMesh.rotation.z = 0.08;
        packSwayPivot.add(scrollMesh);

        for (const sY of [-0.032 * S, 0.032 * S]) {
            const scrollLoop = makeMesh(
                `scroll_loop_${sY > 0 ? 'top' : 'bot'}`,
                makeRoundedBox(L.rScroll * 2.35, 0.014 * S, L.rScroll * 2.35, 0.004 * S, 2, 2.3),
                matTrim
            );
            scrollLoop.position.set(scrollX, scrollY + sY, localPouchZ - 0.002 * S);
            scrollLoop.rotation.z = 0.08;
            packSwayPivot.add(scrollLoop);
        }

        const talismanCard = makeMesh(
            'ofuda_talisman_plate',
            makeRoundedBox(0.034 * S, 0.058 * S, 0.005 * S, 0.0015 * S, 2, 2.2),
            matCloth
        );
        talismanCard.position.set(sideX, sideY - L.rBomb * 0.35, sideZ + L.rBomb * 1.10);
        talismanCard.rotation.z = -0.08;
        packSwayPivot.add(talismanCard);

        mountSurfaceDecal('ofuda_talisman_decal', talismanCard, matTalismanDecal, [0.030 * S, 0.052 * S], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0035,
            parent: packSwayPivot
        });
    }

    // 6. Standard Sockets & Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('arrow_draw', packSwayPivot, [0, flapHingeY + 0.055 * S, localPouchZ], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider(mountGroup, { name: 'col_hip_mount', type: 'box', parentNode: animGroup, pad: 0.005 * S, layer: 'equipment' });
    addAutoCollider(packSwayPivot, { name: 'col_kunai_pouch', type: 'box', parentNode: packSwayPivot, pad: 0.008 * S, layer: 'equipment' });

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