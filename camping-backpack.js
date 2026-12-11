// Asset: camping_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
// Primary: Waxed canvas rucksack + recessed throat | Secondary: Leather straps & buckles | Tertiary: Bedroll, canteen, brass lantern & trekking pole

export const meta = {
    id: 'camping_backpack',
    name: 'Expedition Camping Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'gear_storage'],
    sceneTags: ['backpack', 'camping', 'outdoor', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_ranger', options: ['forest_ranger', 'alpine_ochre', 'midnight_trail'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCampGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Ranger Expedition', values: { colorway: 'forest_ranger', strapMode: 'worn', packBulk: 1.0, hasCampGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked Daypack', values: { colorway: 'forest_ranger', strapMode: 'tucked', packBulk: 0.85, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Alpine Loadout', values: { colorway: 'alpine_ochre', strapMode: 'worn', packBulk: 1.2, hasCampGear: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Trail Camp', values: { colorway: 'midnight_trail', strapMode: 'worn', packBulk: 1.05, hasCampGear: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Camp Cache', values: { colorway: 'alpine_ochre', strapMode: 'tucked', packBulk: 1.0, hasCampGear: true, openAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['camp_lantern', 'hiking_trekking_pole', 'camping_tent', 'ranger_hat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        makeTorsoConformedStrap, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_ranger', 'alpine_ochre', 'midnight_trail'], 'forest_ranger');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packBulk = clamp(options.packBulk, 0.85, 1.2, 1.0);
    const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packBulk, hasCampGear, openAmount, nightMode, scale: S });

    const PALETTES = {
        forest_ranger: {
            canvas: '#3B6E4C', leather: '#5E3B22', cloth: '#D98A3B',
            liner: '#EFE4CE', brass: '#D4A24C', steel: '#A8B5C2',
            wood: '#8F6039', glow: '#FF9E2C', patchBg: '#274933'
        },
        alpine_ochre: {
            canvas: '#C27D38', leather: '#4D2E1B', cloth: '#2E627A',
            liner: '#F4EBDC', brass: '#D9A84E', steel: '#B4C0CC',
            wood: '#7A4F2B', glow: '#FFB03B', patchBg: '#7A431D'
        },
        midnight_trail: {
            canvas: '#2F3E52', leather: '#3B2B24', cloth: '#B84A39',
            liner: '#DDE3EA', brass: '#CFA052', steel: '#95A3B3',
            wood: '#6E4B30', glow: '#FFAE42', patchBg: '#1D2838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_ranger;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const backClearZ = Math.max(0.014 * S, (clr.backClearZ || 0.018) * S);
    const bodyW = 0.34 * S * packBulk;
    const bodyH = 0.44 * S * (0.94 + 0.06 * packBulk);
    const bodyD = 0.19 * S * packBulk;
    const padThick = 0.026 * S;
    const padZ = backClearZ + padThick * 0.5;
    const swayY = 0.14 * S;
    const swayZ = backClearZ + padThick + 0.008 * S;
    const bodyLocalY = -0.15 * S;
    const bodyLocalZ = bodyD * 0.5 + 0.008 * S;

    const L = strictLayout({
        S,
        backClearZ,
        padW: bodyW * 0.90,
        padH: bodyH * 0.90,
        padThick,
        padY: -0.01 * S,
        padZ,
        strapX: Math.min(bodyW * 0.34, (clr.torsoHalfW || 0.14) * S * 0.82),
        strapTopY: 0.15 * S,
        strapBotY: -0.17 * S,
        swayY,
        swayZ,
        bodyW,
        bodyH,
        bodyD,
        bodyLocalY,
        bodyLocalZ,
        bootH: 0.095 * S,
        lidHingeY: bodyLocalY + bodyH * 0.5 - 0.004 * S,
        lidHingeZ: bodyLocalZ - bodyD * 0.44,
        lidW: bodyW * 1.04,
        lidH: 0.068 * S,
        lidD: bodyD * 1.08,
        frontPocketW: bodyW * 0.68,
        frontPocketH: bodyH * 0.42,
        frontPocketD: 0.058 * S * packBulk,
        sidePouchW: 0.064 * S * packBulk,
        sidePouchH: bodyH * 0.52,
        sidePouchD: bodyD * 0.62,
        rRoll: 0.058 * S * packBulk,
        rollLen: bodyW * 1.06,
        rCanteen: 0.044 * S,
        canteenH: 0.155 * S,
        rLantern: 0.036 * S,
        lanternH: 0.112 * S,
        rPole: 0.011 * S,
        poleLen: bodyH * 1.18
    });

    const matCanvas = makeMat('mat_pack_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_pack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_pack_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_pack_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.01, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_pack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_pack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F0FA', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPatch = makeCanvasDecal('mat_trail_patch', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.patchBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.liner;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.55, cy + r * 0.22);
        ctx.lineTo(cx - r * 0.10, cy - r * 0.38);
        ctx.lineTo(cx + r * 0.20, cy + r * 0.06);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.58, cy + r * 0.22);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx + r * 0.28, cy - r * 0.42, r * 0.13, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.liner;
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RANGER 07', cx, cy + r * 0.48, r * 1.25);
    }, {
        size: 256, clipCircle: true, roughness: 0.78, metalness: 0.02,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.18
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_ranger;
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_pack_cloth) matByName.mat_pack_cloth.color.set(p.cloth);
        if (matByName.mat_pack_liner) matByName.mat_pack_liner.color.set(p.liner);
        if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
        if (matByName.mat_pack_steel) matByName.mat_pack_steel.color.set(p.steel);
        if (matByName.mat_pack_wood) matByName.mat_pack_wood.color.set(p.wood);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.55);
        }
        if (matByName.mat_trail_patch) {
            setDayEmissive(matByName.mat_trail_patch, '#000000', 0.0);
            setNightEmissive(matByName.mat_trail_patch, p.glow, 0.18);
        }
    });

    // --- 1. Back Harness Frame & Straps (Mounted on animGroup) ---
    const backPad = markNamedPart(makeMesh(
        'back_lumbar_pad',
        makeRoundedBox(L.padW, L.padH, L.padThick, 0.014 * S, 2, 2.35),
        matLeather
    ));
    backPad.position.set(0, L.padY, L.padZ);
    animGroup.add(backPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const stayBar = makeMesh(
            `frame_stay_bar_${tag}`,
            makeRoundedBox(0.022 * S, L.padH * 0.86, 0.014 * S, 0.005 * S, 2, 2.2),
            matSteel
        );
        stayBar.position.set(sgn * L.strapX * 0.88, L.padY, L.padZ + L.padThick * 0.35);
        animGroup.add(stayBar);

        const topAnchor = makeMesh(
            `strap_anchor_top_${tag}`,
            makeRoundedBox(0.044 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3),
            matBrass
        );
        topAnchor.position.set(sgn * L.strapX, L.strapTopY, L.padZ);
        animGroup.add(topAnchor);

        const botAnchor = makeMesh(
            `strap_anchor_bot_${tag}`,
            makeRoundedBox(0.044 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3),
            matBrass
        );
        botAnchor.position.set(sgn * L.strapX, L.strapBotY, L.padZ);
        animGroup.add(botAnchor);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.strapX, L.strapTopY, L.backClearZ + 0.008 * S],
                [sgn * L.strapX, L.strapBotY, L.backClearZ + 0.008 * S],
                {
                    mode: 'over_shoulder',
                    clearance: 0.014 * S,
                    strapWidth: 0.042 * S,
                    strapThick: 0.012 * S,
                    inBackMountSpace: true,
                    zeroOrigin: false
                }
            );
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${tag}`, strapGeo, matLeather));
            animGroup.add(strapMesh);
        } else {
            const tuckedLoop = makeMesh(
                `tucked_strap_loop_${tag}`,
                makeTaperedTube([
                    [sgn * L.strapX, L.strapTopY - 0.006 * S, L.backClearZ + 0.006 * S],
                    [sgn * L.strapX * 0.94, L.padY + 0.04 * S, L.backClearZ - 0.004 * S],
                    [sgn * L.strapX * 0.96, L.padY - 0.05 * S, L.backClearZ - 0.002 * S],
                    [sgn * L.strapX, L.strapBotY + 0.006 * S, L.backClearZ + 0.006 * S]
                ], [0.016 * S, 0.018 * S, 0.018 * S, 0.016 * S], 12, 8, { profile: 'strap', aspect: 0.35 }),
                matLeather
            );
            animGroup.add(tuckedLoop);
        }
    }

    const lumbarCushion = makeMesh(
        'lumbar_cushion_bar',
        makeRoundedBox(L.padW * 0.84, 0.075 * S, 0.022 * S, 0.014 * S, 2, 2.4),
        matCanvas
    );
    lumbarCushion.position.set(0, L.padY - L.padH * 0.32, L.padZ - 0.008 * S);
    animGroup.add(lumbarCushion);

    const grabHandle = markNamedPart(makeMesh(
        'top_grab_handle',
        makeTaperedTube([
            [-0.068 * S, L.padY + L.padH * 0.45, L.padZ],
            [-0.045 * S, L.padY + L.padH * 0.58, L.padZ - 0.006 * S],
            [0.045 * S, L.padY + L.padH * 0.58, L.padZ - 0.006 * S],
            [0.068 * S, L.padY + L.padH * 0.45, L.padZ]
        ], [0.010 * S, 0.012 * S, 0.012 * S, 0.010 * S], 12, 8, { profile: 'strap', aspect: 0.65 }),
        matLeather
    ));
    animGroup.add(grabHandle);

    // --- 2. Main Pack Sway Pivot ---
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main sculpted waxed canvas sack
    const packBody = markNamedPart(makeMesh(
        'pack_main_body',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.032 * S, { segments: 3, smoothness: 2.35, taper: 0.90, taperAnchor: 'bottom' }),
        matCanvas
    ));
    packBody.position.set(0, L.bodyLocalY, L.bodyLocalZ);
    packSwayPivot.add(packBody);

    // Reinforced leather bottom boot cap (proud step to avoid coplanar overlap)
    const leatherBoot = markNamedPart(makeMesh(
        'pack_leather_boot',
        makeRoundedBox(L.bodyW + 0.012 * S, L.bootH, L.bodyD + 0.012 * S, 0.026 * S, 2, 2.35),
        matLeather
    ));
    leatherBoot.position.set(0, L.bodyLocalY - L.bodyH * 0.5 + L.bootH * 0.46, L.bodyLocalZ);
    packSwayPivot.add(leatherBoot);

    // Recessed top throat cavity + drawstring inner snow collar (open-state interior detail)
    const topThroat = markNamedPart(makeMesh(
        'pack_top_throat',
        makeRecessedPanel(L.bodyW * 0.84, 0.052 * S, L.bodyD * 0.82, 0.022 * S, 0.040 * S, 0.008 * S, { upAxis: '+y' }),
        matLeather
    ));
    topThroat.position.set(0, L.bodyLocalY + L.bodyH * 0.5 - 0.016 * S, L.bodyLocalZ);
    packSwayPivot.add(topThroat);

    const innerCollar = makeMesh(
        'pack_drawstring_collar',
        makeLatheProfile([
            [0, 0],
            [L.bodyD * 0.36, 0],
            [L.bodyD * 0.38, 0.024 * S],
            [L.bodyD * 0.28, 0.044 * S],
            [L.bodyD * 0.32, 0.058 * S],
            [0, 0.056 * S]
        ], 16, [L.bodyW / L.bodyD * 0.86, 1.0, 0.92]),
        matLiner
    );
    innerCollar.position.set(0, L.bodyLocalY + L.bodyH * 0.5 - 0.032 * S, L.bodyLocalZ);
    packSwayPivot.add(innerCollar);

    const cordToggle = makeMesh(
        'drawstring_toggle',
        makeRoundedBox(0.028 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.3),
        matBrass
    );
    cordToggle.position.set(0, L.bodyLocalY + L.bodyH * 0.5 + 0.014 * S, L.bodyLocalZ + L.bodyD * 0.32);
    packSwayPivot.add(cordToggle);

    // Front bellows pocket + expedition patch decal
    const frontPocket = markNamedPart(makeMesh(
        'front_bellows_pocket',
        makeRoundedBox(L.frontPocketW, L.frontPocketH, L.frontPocketD, 0.018 * S, 2, 2.4),
        matCanvas
    ));
    frontPocket.position.set(0, L.bodyLocalY - L.bodyH * 0.14, L.bodyLocalZ + L.bodyD * 0.5 + L.frontPocketD * 0.36);
    packSwayPivot.add(frontPocket);

    const frontPocketFlap = makeMesh(
        'front_pocket_flap',
        makeRoundedBox(L.frontPocketW + 0.014 * S, 0.048 * S, L.frontPocketD + 0.014 * S, 0.012 * S, 2, 2.35),
        matLeather
    );
    frontPocketFlap.position.set(0, L.bodyLocalY - L.bodyH * 0.14 + L.frontPocketH * 0.44, L.bodyLocalZ + L.bodyD * 0.5 + L.frontPocketD * 0.38);
    packSwayPivot.add(frontPocketFlap);

    mountSurfaceDecal('expedition_trail_patch', frontPocket, matPatch, [0.088 * S, 0.088 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.014 * S],
        conformToSurface: 'auto',
        parent: packSwayPivot
    });

    // Twin front leather buckle straps & brass roller buckles
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sx = sgn * L.bodyW * 0.25;
        const frontZ = L.bodyLocalZ + L.bodyD * 0.5 + 0.006 * S;

        const lowerStrap = makeMesh(
            `front_buckle_strap_${tag}`,
            makeRoundedBox(0.028 * S, L.bodyH * 0.72, 0.012 * S, 0.004 * S, 2, 2.2),
            matLeather
        );
        lowerStrap.position.set(sx, L.bodyLocalY - 0.01 * S, frontZ + L.frontPocketD * 0.44);
        packSwayPivot.add(lowerStrap);

        const buckleFrame = markNamedPart(makeMesh(
            `front_brass_buckle_${tag}`,
            makeRecessedPanel(0.038 * S, 0.044 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' }),
            matBrass
        ));
        buckleFrame.position.set(sx, L.bodyLocalY + L.bodyH * 0.14, frontZ + L.frontPocketD * 0.48);
        packSwayPivot.add(buckleFrame);

        const pocketStud = makeMesh(
            `pocket_snap_stud_${tag}`,
            new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8),
            matBrass
        );
        pocketStud.rotation.x = Math.PI * 0.5;
        pocketStud.position.set(sx * 0.75, L.bodyLocalY - L.bodyH * 0.14 + L.frontPocketH * 0.42, frontZ + L.frontPocketD * 0.90);
        packSwayPivot.add(pocketStud);
    }

    // Left-side (-X) utility pouch + rolled trail map tube
    const leftPouch = markNamedPart(makeMesh(
        'side_utility_pouch_l',
        makeRoundedBox(L.sidePouchW, L.sidePouchH, L.sidePouchD, 0.016 * S, 2, 2.35),
        matCanvas
    ));
    leftPouch.position.set(-(L.bodyW * 0.5 + L.sidePouchW * 0.34), L.bodyLocalY - L.bodyH * 0.12, L.bodyLocalZ);
    packSwayPivot.add(leftPouch);

    const leftPouchCap = makeMesh(
        'side_pouch_flap_l',
        makeRoundedBox(L.sidePouchW + 0.012 * S, 0.036 * S, L.sidePouchD + 0.012 * S, 0.010 * S, 2, 2.3),
        matLeather
    );
    leftPouchCap.position.set(-(L.bodyW * 0.5 + L.sidePouchW * 0.35), L.bodyLocalY - L.bodyH * 0.12 + L.sidePouchH * 0.48, L.bodyLocalZ);
    packSwayPivot.add(leftPouchCap);

    // Right-side (+X) leather canteen holster + aluminum camp canteen
    const rightHolster = markNamedPart(makeMesh(
        'side_canteen_holster_r',
        makeRoundedBox(L.rCanteen * 2.1, L.canteenH * 0.62, L.rCanteen * 2.1, 0.016 * S, 2, 2.3),
        matLeather
    ));
    rightHolster.position.set(L.bodyW * 0.5 + L.rCanteen * 0.72, L.bodyLocalY - L.bodyH * 0.16, L.bodyLocalZ + 0.012 * S);
    packSwayPivot.add(rightHolster);

    const canteenBody = markNamedPart(makeMesh(
        'side_camp_canteen_r',
        makeLatheProfile([
            [0, 0],
            [L.rCanteen * 0.88, 0],
            [L.rCanteen, 0.016 * S],
            [L.rCanteen, L.canteenH * 0.72],
            [L.rCanteen * 0.52, L.canteenH * 0.86],
            [L.rCanteen * 0.42, L.canteenH * 0.86],
            [L.rCanteen * 0.42, L.canteenH],
            [0, L.canteenH]
        ], 14),
        matSteel
    ));
    canteenBody.position.set(L.bodyW * 0.5 + L.rCanteen * 0.76, L.bodyLocalY - L.bodyH * 0.16 - L.canteenH * 0.30, L.bodyLocalZ + 0.012 * S);
    packSwayPivot.add(canteenBody);

    const canteenCap = makeMesh(
        'canteen_brass_cap_r',
        makeLatheProfile([
            [0, 0],
            [L.rCanteen * 0.48, 0],
            [L.rCanteen * 0.48, 0.022 * S],
            [L.rCanteen * 0.36, 0.028 * S],
            [0, 0.028 * S]
        ], 12),
        matBrass
    );
    canteenCap.position.set(L.bodyW * 0.5 + L.rCanteen * 0.76, L.bodyLocalY - L.bodyH * 0.16 + L.canteenH * 0.68, L.bodyLocalZ + 0.012 * S);
    packSwayPivot.add(canteenCap);

    // --- 3. Hinged Top Rain Flap Lid (flap_lid_pivot -> flap_lid_offset) ---
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const openRad = -openAmount * (Math.PI * 0.54);
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [openRad, 0, 0] });

    const lidShell = markNamedPart(makeMesh(
        'flap_lid_hood',
        makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.024 * S, { segments: 3, smoothness: 2.4, taper: 0.92, taperAnchor: 'bottom' }),
        matCanvas
    ));
    lidShell.position.set(0, L.lidH * 0.38, L.lidD * 0.48);
    flapLidOffset.add(lidShell);

    const lidFrontLip = makeMesh(
        'flap_lid_front_lip',
        makeRoundedBox(L.lidW * 0.96, 0.072 * S, 0.026 * S, 0.010 * S, 2, 2.3),
        matCanvas
    );
    lidFrontLip.position.set(0, -0.010 * S, L.lidD * 0.95);
    flapLidOffset.add(lidFrontLip);

    const lidLeatherTrim = makeMesh(
        'flap_lid_trim_band',
        makeRoundedBox(L.lidW + 0.010 * S, 0.022 * S, L.lidD + 0.010 * S, 0.008 * S, 2, 2.25),
        matLeather
    );
    lidLeatherTrim.position.set(0, L.lidH * 0.10, L.lidD * 0.48);
    flapLidOffset.add(lidLeatherTrim);

    // Top-down visual detail: lid daisy-chain webbing & brass lashing rings
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const lidStrap = makeMesh(
            `lid_top_strap_${tag}`,
            makeRoundedBox(0.028 * S, 0.014 * S, L.lidD * 0.90, 0.004 * S, 2, 2.2),
            matLeather
        );
        lidStrap.position.set(sgn * L.bodyW * 0.25, L.lidH * 0.72, L.lidD * 0.48);
        flapLidOffset.add(lidStrap);

        const lidTongue = makeMesh(
            `lid_strap_tongue_${tag}`,
            makeRoundedBox(0.026 * S, 0.095 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matLeather
        );
        lidTongue.position.set(sgn * L.bodyW * 0.25, -0.022 * S, L.lidD * 0.97);
        flapLidOffset.add(lidTongue);

        const lidRing = makeMesh(
            `lid_lash_ring_${tag}`,
            makeRoundedBox(0.026 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.2),
            matBrass
        );
        lidRing.position.set(sgn * L.bodyW * 0.25, L.lidH * 0.78, L.lidD * 0.34);
        flapLidOffset.add(lidRing);
    }

    // --- 4. Optional Asymmetric Camp Gear Cluster (hasCampGear) ---
    if (hasCampGear) {
        // Under-slung rolled sleeping pad / bedroll (keeps top flap_lid_pivot 100% clear)
        const rollY = L.bodyLocalY - L.bodyH * 0.5 - L.rRoll * 0.82;
        const rollZ = L.bodyLocalZ + 0.012 * S;
        const bedroll = markNamedPart(makeMesh(
            'camp_bedroll_mat',
            makeLatheProfile([
                [0, -L.rollLen * 0.5],
                [L.rRoll * 0.92, -L.rollLen * 0.5],
                [L.rRoll, -L.rollLen * 0.45],
                [L.rRoll * 0.98, 0],
                [L.rRoll, L.rollLen * 0.45],
                [L.rRoll * 0.92, L.rollLen * 0.5],
                [0, L.rollLen * 0.5]
            ], 16),
            matCloth
        ));
        bedroll.rotation.z = -Math.PI * 0.5;
        bedroll.position.set(0, rollY, rollZ);
        packSwayPivot.add(bedroll);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const rx = sgn * L.rollLen * 0.30;
            const cinchBand = makeMesh(
                `bedroll_cinch_strap_${tag}`,
                makeLatheProfile([
                    [0, -0.014 * S],
                    [L.rRoll + 0.008 * S, -0.014 * S],
                    [L.rRoll + 0.008 * S, 0.014 * S],
                    [0, 0.014 * S]
                ], 14),
                matLeather
            );
            cinchBand.rotation.z = -Math.PI * 0.5;
            cinchBand.position.set(rx, rollY, rollZ);
            packSwayPivot.add(cinchBand);

            const cinchBuckle = makeMesh(
                `bedroll_cinch_buckle_${tag}`,
                makeRoundedBox(0.032 * S, 0.024 * S, 0.018 * S, 0.004 * S, 2, 2.2),
                matBrass
            );
            cinchBuckle.position.set(rx, rollY + 0.008 * S, rollZ + L.rRoll + 0.008 * S);
            packSwayPivot.add(cinchBuckle);
        }

        // Asymmetric left-side (-X) diagonal lashed trekking pole / camp staff
        const poleGroup = makeGroup('trekking_pole_assembly');
        poleGroup.position.set(-(L.bodyW * 0.5 + 0.036 * S), L.bodyLocalY + 0.02 * S, L.bodyLocalZ - 0.032 * S);
        poleGroup.rotation.set(0.08 + (rand() - 0.5) * 0.04, 0, 0.14);
        packSwayPivot.add(poleGroup);

        const poleShaft = markNamedPart(makeMesh(
            'camp_trekking_pole',
            makeTaperedTube([[0, -L.poleLen * 0.5, 0], [0, L.poleLen * 0.5, 0]], [L.rPole * 0.78, L.rPole], 10, 8),
            matWood
        ));
        const poleGrip = makeMesh(
            'trekking_pole_grip',
            makeRoundedBox(L.rPole * 2.5, 0.085 * S, L.rPole * 2.5, 0.008 * S, 2, 2.3),
            matLeather
        );
        poleGrip.position.set(0, L.poleLen * 0.5 - 0.045 * S, 0);
        const poleTip = makeMesh(
            'trekking_pole_tip',
            makeLatheProfile([
                [0, -0.042 * S],
                [L.rPole * 0.35, -0.038 * S],
                [L.rPole * 1.1, 0],
                [0, 0]
            ], 10),
            matSteel
        );
        poleTip.position.set(0, -L.poleLen * 0.5, 0);
        poleGroup.add(poleShaft, poleGrip, poleTip);

        const poleLoop = makeMesh(
            'trekking_pole_lash_loop',
            makeRoundedBox(0.056 * S, 0.026 * S, 0.038 * S, 0.007 * S, 2, 2.2),
            matLeather
        );
        poleLoop.position.set(-(L.bodyW * 0.49), L.bodyLocalY + L.bodyH * 0.24, L.bodyLocalZ - 0.022 * S);
        packSwayPivot.add(poleLoop);

        // Asymmetric right-side (+X) hanging brass camp lantern on carabiner pivot
        const lanternHook = makeMesh(
            'lantern_carabiner_hook',
            makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.007 * S, 2, 2.3),
            matSteel
        );
        const lanternAnchorPos = [L.bodyW * 0.5 + 0.038 * S, L.bodyLocalY + L.bodyH * 0.24, L.bodyLocalZ + 0.014 * S];
        lanternHook.position.set(lanternAnchorPos[0] - 0.018 * S, lanternAnchorPos[1], lanternAnchorPos[2]);
        packSwayPivot.add(lanternHook);

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_sway_pivot', packSwayPivot, lanternAnchorPos, {
            role: 'hanging_lantern',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-24, 24] }
        }));

        const lanternCap = markNamedPart(makeMesh(
            'camp_lantern_hood',
            makeLatheProfile([
                [0, -0.026 * S],
                [L.rLantern * 1.18, -0.026 * S],
                [L.rLantern * 0.92, -0.008 * S],
                [L.rLantern * 0.45, 0.004 * S],
                [0, 0.006 * S]
            ], 14),
            matBrass
        ));
        lanternCap.position.set(0, -0.012 * S, 0);
        lanternPivot.add(lanternCap);

        const lanternBase = makeMesh(
            'camp_lantern_base',
            makeLatheProfile([
                [0, 0],
                [L.rLantern * 0.96, 0],
                [L.rLantern * 1.06, 0.016 * S],
                [L.rLantern * 0.90, 0.028 * S],
                [0, 0.028 * S]
            ], 14),
            matBrass
        );
        lanternBase.position.set(0, -L.lanternH, 0);
        lanternPivot.add(lanternBase);

        const lanternGlass = makeMesh(
            'camp_lantern_globe',
            makeLatheProfile([
                [0, 0],
                [L.rLantern * 0.76, 0],
                [L.rLantern * 0.86, L.lanternH * 0.28],
                [L.rLantern * 0.76, L.lanternH * 0.56],
                [0, L.lanternH * 0.56]
            ], 14),
            matGlass,
            false
        );
        lanternGlass.position.set(0, -L.lanternH + 0.024 * S, 0);
        lanternPivot.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'camp_lantern_wick_glow',
            makeLatheProfile([
                [0, 0],
                [L.rLantern * 0.34, 0.012 * S],
                [L.rLantern * 0.26, 0.036 * S],
                [0, 0.048 * S]
            ], 10),
            matGlow,
            false
        ));
        lanternCore.position.set(0, -L.lanternH + 0.030 * S, 0);
        lanternPivot.add(lanternCore);

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.3;
            const gx = Math.cos(ang) * L.rLantern * 0.98;
            const gz = Math.sin(ang) * L.rLantern * 0.98;
            makeStrutBetween(
                `lantern_guard_bar_${i + 1}`,
                [gx, -0.036 * S, gz],
                [gx, -L.lanternH + 0.022 * S, gz],
                0.0038 * S,
                matBrass,
                { embed: 0.004 * S, radialSeg: 6, parent: lanternPivot }
            );
        }

        addCollider({
            name: 'col_camp_bedroll',
            type: 'capsule',
            parentNode: packSwayPivot,
            center: [0, rollY, rollZ],
            radius: L.rRoll * 1.08,
            height: L.rollLen,
            axis: 'x',
            layer: 'equipment'
        });
    }

    // --- 5. Standard Sockets & Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.bodyLocalY + L.bodyH * 0.28, L.bodyLocalZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', flapLidOffset, [0, L.lidH * 0.78, L.lidD * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_pack_main',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bodyLocalY, L.bodyLocalZ + 0.015 * S],
        halfExtents: [L.bodyW * 0.62, L.bodyH * 0.52, L.bodyD * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_lid',
        type: 'box',
        parentNode: flapLidPivot,
        center: [0, L.lidH * 0.38, L.lidD * 0.48],
        halfExtents: [L.lidW * 0.52, L.lidH * 0.55, L.lidD * 0.52],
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