// Asset: tactical_gun_holster | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted hip-mount gun holster with articulated thumb-break retention strap,
// optional spare magazine pouch, drop-leg thigh strap, and embossed crest decal.

export const meta = {
    id: 'tactical_gun_holster',
    name: 'Tactical Gun Holster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hip', 'weapon_retention', 'hinged_strap'],
    sceneTags: ['holster', 'wearable', 'tactical', 'leather', 'hip_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_leather', options: ['frontier_leather', 'tactical_kydex', 'cyber_enforcer'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasMagPouch: { type: 'boolean', group: 'structure', default: true },
        hasThighStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontier Marshal Rig', values: { colorway: 'frontier_leather', fitClearance: 1.0, openAmount: 0.0, hasMagPouch: true, hasThighStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Belt Shell', values: { colorway: 'tactical_kydex', fitClearance: 0.9, openAmount: 0.0, hasMagPouch: false, hasThighStrap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Drop-Leg Rig', values: { colorway: 'frontier_leather', fitClearance: 1.15, openAmount: 0.2, hasMagPouch: true, hasThighStrap: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Quick-Draw', values: { colorway: 'cyber_enforcer', fitClearance: 1.05, openAmount: 0.8, hasMagPouch: true, hasThighStrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Ride Duty Holster', values: { colorway: 'tactical_kydex', fitClearance: 1.0, openAmount: 0.4, hasMagPouch: true, hasThighStrap: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['frontier_revolver', 'utility_ammo_belt', 'tactical_leg_pouch', 'marshal_sheriff_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_leather', 'tactical_kydex', 'cyber_enforcer'], 'frontier_leather');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasMagPouch = options.hasMagPouch !== undefined ? Boolean(options.hasMagPouch) : true;
    const hasThighStrap = options.hasThighStrap !== undefined ? Boolean(options.hasThighStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasMagPouch, hasThighStrap, nightMode, scale: S });

    const PALETTES = {
        frontier_leather: { body: '#6E4726', trim: '#4A2C16', webbing: '#5A3A22', metal: '#D4A24C', darkMetal: '#3A414A', accent: '#FF9E2C', badgeBg: '#5A361B', badgeInk: '#E8C67A', bodyRough: 0.72 },
        tactical_kydex: { body: '#3B424C', trim: '#272C33', webbing: '#4B5342', metal: '#B8C4D0', darkMetal: '#262B32', accent: '#56E39F', badgeBg: '#2A3038', badgeInk: '#D2DCE6', bodyRough: 0.56 },
        cyber_enforcer: { body: '#2E3440', trim: '#1E232B', webbing: '#363E4D', metal: '#C6D2DE', darkMetal: '#232832', accent: '#00E5FF', badgeBg: '#1C222B', badgeInk: '#00E5FF', bodyRough: 0.48 }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        fitClearance,
        hasMagPouch,
        hasThighStrap,
        paddleW: 0.148 * S,
        paddleH: 0.165 * S,
        paddleD: 0.020 * S,
        mountZ: Math.max(0.014 * S, (clr.mountZ || 0.014) * S * fitClearance),
        bodyWTop: 0.128 * S,
        bodyWBot: 0.068 * S,
        bodyH: 0.245 * S,
        bodyDTop: 0.068 * S,
        bodyDBot: 0.044 * S,
        bodyCenterZ: 0.056 * S * fitClearance,
        mouthY: 0.028 * S,
        toeY: -0.218 * S,
        flapHingeY: 0.036 * S,
        flapHingeZ: 0.022 * S * fitClearance,
        pouchX: 0.088 * S,
        pouchY: -0.052 * S,
        pouchZ: 0.056 * S * fitClearance,
        pouchW: 0.058 * S,
        pouchH: 0.122 * S,
        pouchD: 0.042 * S,
        rRivet: 0.0085 * S,
        rScrew: 0.0095 * S,
        rSnap: 0.0135 * S,
        rRing: 0.024 * S
    });

    const sTop = [
        [-0.52, -0.44], [-0.20, -0.50], [0.26, -0.48], [0.54, -0.34],
        [0.58, 0.04], [0.46, 0.42], [0.14, 0.52], [-0.28, 0.50], [-0.54, 0.30], [-0.58, -0.08]
    ];
    const sMid = [
        [-0.48, -0.44], [-0.16, -0.50], [0.24, -0.46], [0.50, -0.30],
        [0.52, 0.04], [0.40, 0.42], [0.10, 0.52], [-0.26, 0.50], [-0.48, 0.28], [-0.52, -0.08]
    ];
    const sBot = [
        [-0.46, -0.42], [-0.14, -0.48], [0.20, -0.46], [0.46, -0.28],
        [0.48, 0.02], [0.36, 0.40], [0.08, 0.50], [-0.24, 0.48], [-0.46, 0.26], [-0.48, -0.08]
    ];

    const matBody = makeMat('mat_holster_body', 'primary_surface', {
        color: pal.body, roughness: pal.bodyRough, metalness: 0.04,
        microKind: colorway === 'frontier_leather' ? 'leather' : 'carbon_weave', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_holster_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_strap_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_hardware_dark', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matStatus = makeMat('mat_status_pip', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.12,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_holster_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.badgeInk;
        ctx.fillStyle = pal.badgeBg;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 36);
        ctx.fill();
        ctx.stroke();

        ctx.setLineDash([14, 10]);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(44, 44, w - 88, h - 88, 24);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.badgeInk;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? 74 : 32;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const px = cx + Math.cos(a) * r;
            const py = cy - 26 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy - 26, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.badgeInk;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DIV-09', cx, h - 86, w - 120);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_leather;
        if (matByName.mat_holster_body) {
            matByName.mat_holster_body.color.set(p.body);
            setBasePbr(matByName.mat_holster_body, { roughness: p.bodyRough });
        }
        if (matByName.mat_holster_trim) matByName.mat_holster_trim.color.set(p.trim);
        if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.webbing);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.metal);
        if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.darkMetal);
        if (matByName.mat_status_pip) {
            matByName.mat_status_pip.color.set(p.accent);
            setDayEmissive(matByName.mat_status_pip, p.accent, 0.22);
            setNightEmissive(matByName.mat_status_pip, p.accent, 1.35);
        }
    });

    // 1. Static Belt-Mount Paddle & Rear Belt Loops (on animGroup)
    const paddleMesh = markNamedPart(makeMesh(
        'belt_mount_paddle',
        makeRoundedBox(L.paddleW, L.paddleH, L.paddleD, 0.008 * S, { segments: 2, smoothness: 2.5, taper: 0.90 }),
        matTrim
    ));
    paddleMesh.position.set(0, -0.025 * S, L.mountZ);
    animGroup.add(paddleMesh);

    const loopProfile = [
        [-0.012 * S, -0.056 * S], [0.004 * S, -0.056 * S], [0.004 * S, 0.056 * S], [-0.012 * S, 0.056 * S],
        [-0.026 * S, 0.042 * S], [-0.026 * S, -0.042 * S]
    ];
    for (const [idx, lx] of [-0.044 * S, 0.044 * S].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const beltLoop = makeMesh(
            `belt_loop_${tag}`,
            makeBeveledExtrude(loopProfile, 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }),
            matDarkMetal
        );
        beltLoop.position.set(lx, -0.012 * S, L.mountZ - 0.004 * S);
        animGroup.add(beltLoop);
    }

    const keeperBarTop = makeMesh('belt_keeper_top', makeRoundedBox(0.128 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
    keeperBarTop.position.set(0, 0.036 * S, L.mountZ - 0.014 * S);
    const keeperBarBot = makeMesh('belt_keeper_bot', makeRoundedBox(0.128 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
    keeperBarBot.position.set(0, -0.062 * S, L.mountZ - 0.014 * S);
    animGroup.add(keeperBarTop, keeperBarBot);

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet, 0.004 * S], [L.rRivet * 0.65, 0.008 * S], [0, 0.009 * S]
    ], lodSeg(10, 6));
    for (const [idx, [rx, ry]] of [[-0.054 * S, 0.034 * S], [0.054 * S, 0.034 * S], [-0.048 * S, -0.082 * S], [0.048 * S, -0.082 * S]].entries()) {
        const rearRivet = makeMesh(`paddle_rivet_${idx + 1}`, rivetGeo, matMetal);
        rearRivet.rotation.x = -Math.PI * 0.5;
        rearRivet.position.set(rx, ry, L.mountZ - L.paddleD * 0.5 + 0.002 * S);
        animGroup.add(rearRivet);
    }

    // 2. Articulated Holster Body Pivot (Zeroed Rest Pose, strict -4 deg cap to prevent hip clip)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, -0.015 * S, L.mountZ], {
        role: 'holster_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-8, 8] }
    }));

    const mountBridge = makeMesh('holster_mount_bridge', makeRoundedBox(0.104 * S, 0.132 * S, 0.030 * S, 0.008 * S, 2, 2.4), matTrim);
    mountBridge.position.set(0, -0.042 * S, 0.022 * S * fitClearance);
    packSwayPivot.add(mountBridge);

    // Primary Sculpted Scabbard Shell via makeLoftSurface
    const holsterLoftGeo = makeLoftSurface(
        [
            [0.006 * S, L.mouthY, L.bodyCenterZ],
            [0.003 * S, -0.055 * S, L.bodyCenterZ + 0.003 * S],
            [-0.005 * S, -0.145 * S, L.bodyCenterZ - 0.002 * S],
            [-0.012 * S, L.toeY, L.bodyCenterZ - 0.006 * S]
        ],
        [
            { t: 0.0, profile: sTop, scaleX: L.bodyWTop, scaleY: L.bodyDTop },
            { t: 0.35, profile: sMid, scaleX: L.bodyWTop * 0.92, scaleY: L.bodyDTop * 0.96 },
            { t: 0.72, profile: sMid, scaleX: L.bodyWBot * 1.18, scaleY: L.bodyDBot * 1.12 },
            { t: 1.0, profile: sBot, scaleX: L.bodyWBot, scaleY: L.bodyDBot }
        ],
        { tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(18, 12), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const holsterShell = markNamedPart(makeMesh('holster_scabbard_shell', holsterLoftGeo, matBody));
    packSwayPivot.add(holsterShell);

    // Recessed Upper Throat Collar & Dark Suede Cavity (Top-Down Polish)
    const throatCollar = markNamedPart(makeMesh(
        'holster_throat_collar',
        makeRecessedPanel(L.bodyWTop * 0.96, 0.026 * S, L.bodyDTop * 0.94, 0.012 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }),
        matTrim
    ));
    throatCollar.position.set(0.006 * S, L.mouthY + 0.002 * S, L.bodyCenterZ);
    packSwayPivot.add(throatCollar);

    const innerLiner = makeMesh(
        'holster_inner_cavity',
        makeRoundedBox(L.bodyWTop * 0.70, 0.024 * S, L.bodyDTop * 0.64, 0.006 * S, 2, 2.2),
        matWebbing
    );
    innerLiner.position.set(0.006 * S, L.mouthY - 0.004 * S, L.bodyCenterZ);
    packSwayPivot.add(innerLiner);

    // Thick Stitched Perimeter Welt Spine
    const weltCurve = [
        [-0.058 * S, L.mouthY - 0.004 * S, L.bodyCenterZ],
        [-0.064 * S, -0.058 * S, L.bodyCenterZ + 0.002 * S],
        [-0.054 * S, -0.148 * S, L.bodyCenterZ - 0.002 * S],
        [-0.040 * S, L.toeY + 0.002 * S, L.bodyCenterZ - 0.006 * S],
        [0.016 * S, L.toeY + 0.004 * S, L.bodyCenterZ - 0.005 * S],
        [0.044 * S, -0.140 * S, L.bodyCenterZ - 0.001 * S],
        [0.068 * S, -0.050 * S, L.bodyCenterZ + 0.004 * S]
    ];
    const weltMesh = markNamedPart(makeMesh(
        'holster_stitched_welt',
        makeTaperedTube(weltCurve, [0.011 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.011 * S, 0.012 * S, 0.011 * S], lodSeg(24, 14), lodSeg(8, 6), { profile: 'd_trim', aspect: 1.25 }),
        matTrim
    ));
    packSwayPivot.add(weltMesh);

    // Outer Sculpted Faceplate, Slide Channel Rib & Decal
    const frontPlate = markNamedPart(makeMesh(
        'holster_outer_panel',
        makeRoundedBox(0.088 * S, 0.138 * S, 0.016 * S, 0.007 * S, { segments: 2, smoothness: 2.5, taper: 0.84 }),
        matBody
    ));
    frontPlate.position.set(0.002 * S, -0.066 * S, L.bodyCenterZ + L.bodyDTop * 0.44);
    packSwayPivot.add(frontPlate);

    mountSurfaceDecal('holster_crest_decal', frontPlate, matCrestDecal, [0.062 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.010 * S], parent: packSwayPivot
    });

    const slideRib = makeMesh(
        'holster_sight_channel_rib',
        makeRoundedBox(0.020 * S, 0.195 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matTrim
    );
    slideRib.position.set(-0.036 * S, -0.088 * S, L.bodyCenterZ + L.bodyDTop * 0.40);
    slideRib.rotation.z = -0.08;
    packSwayPivot.add(slideRib);

    // Dual Retention Tension Screws + Brass Washers on +X Flank
    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew, 0], [L.rScrew, 0.006 * S], [L.rScrew * 0.72, 0.010 * S], [0, 0.011 * S]
    ], lodSeg(10, 6));
    for (const [idx, sy] of [-0.034 * S, -0.098 * S].entries()) {
        const screw = makeMesh(`tension_screw_${idx + 1}`, screwGeo, matMetal);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(0.052 * S, sy, L.bodyCenterZ + L.bodyDTop * 0.36);
        packSwayPivot.add(screw);
    }

    // Tactical Biometric / Retention Lock Housing + Localized Emissive Pip
    const lockHousing = markNamedPart(makeMesh(
        'retention_lock_housing',
        makeRoundedBox(0.032 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matDarkMetal
    ));
    lockHousing.position.set(0.044 * S, 0.006 * S, L.bodyCenterZ + L.bodyDTop * 0.44);
    packSwayPivot.add(lockHousing);

    const statusPip = makeMesh(
        'retention_status_pip',
        makeRoundedBox(0.014 * S, 0.008 * S, 0.008 * S, 0.003 * S, 2, 2.3),
        matStatus, false
    );
    statusPip.position.set(0.044 * S, 0.006 * S, L.bodyCenterZ + L.bodyDTop * 0.44 + 0.008 * S);
    packSwayPivot.add(statusPip);

    // Reinforced Metal Muzzle Toe Cap & Drain Grommet
    const toeCap = markNamedPart(makeMesh(
        'holster_muzzle_toecap',
        makeRoundedBox(L.bodyWBot * 1.04, 0.028 * S, L.bodyDBot * 1.06, 0.008 * S, 2, 2.4),
        matDarkMetal
    ));
    toeCap.position.set(-0.012 * S, L.toeY + 0.006 * S, L.bodyCenterZ - 0.006 * S);
    packSwayPivot.add(toeCap);

    const grommetGeo = makeLatheProfile([
        [0, -0.006 * S], [0.015 * S, -0.006 * S], [0.015 * S, 0.004 * S], [0.011 * S, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(12, 8));
    const muzzleGrommet = makeMesh('muzzle_drain_grommet', grommetGeo, matMetal);
    muzzleGrommet.position.set(-0.012 * S, L.toeY - 0.007 * S, L.bodyCenterZ - 0.006 * S);
    packSwayPivot.add(muzzleGrommet);

    // Female Snap Base on Front Rim
    const snapBase = makeMesh(
        'retention_snap_base',
        makeLatheProfile([[0, 0], [L.rSnap, 0], [L.rSnap, 0.005 * S], [L.rSnap * 0.65, 0.008 * S], [0, 0.008 * S]], lodSeg(12, 8)),
        matMetal
    );
    snapBase.rotation.x = Math.PI * 0.5;
    snapBase.position.set(0.004 * S, 0.008 * S, L.bodyCenterZ + L.bodyDTop * 0.50);
    packSwayPivot.add(snapBase);

    // 3. Hinged Thumb-Break Retention Strap (flap_lid_pivot -> flap_open_offset)
    const flapPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0.004 * S, L.flapHingeY, L.flapHingeZ], {
        role: 'retention_strap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

    const strapAnchorPlate = makeMesh('strap_hinge_anchor', makeRoundedBox(0.044 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4), matDarkMetal);
    strapAnchorPlate.position.set(0, -0.004 * S, 0.004 * S);
    flapOffset.add(strapAnchorPlate);

    const strapSpanZ = L.bodyCenterZ + L.bodyDTop * 0.54 - L.flapHingeZ;
    const strapArchGeo = makeTaperedTube(
        [
            [0, 0, 0],
            [0, 0.044 * S, strapSpanZ * 0.25],
            [0, 0.056 * S, strapSpanZ * 0.62],
            [0, 0.028 * S, strapSpanZ * 0.96],
            [0, -0.028 * S, strapSpanZ + 0.004 * S]
        ],
        [0.015 * S, 0.016 * S, 0.016 * S, 0.015 * S, 0.013 * S],
        lodSeg(18, 12), lodSeg(8, 6), { profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1] }
    );
    const retentionStrap = markNamedPart(makeMesh('retention_thumb_strap', strapArchGeo, matTrim));
    flapOffset.add(retentionStrap);

    const thumbBreakTab = makeMesh('thumb_break_tab', makeRoundedBox(0.032 * S, 0.030 * S, 0.012 * S, 0.005 * S, 2, 2.5), matBody);
    thumbBreakTab.position.set(0, -0.026 * S, strapSpanZ + 0.004 * S);
    flapOffset.add(thumbBreakTab);

    const snapCap = makeMesh(
        'retention_snap_stud',
        makeLatheProfile([[0, 0], [L.rSnap * 0.92, 0], [L.rSnap * 0.92, 0.005 * S], [L.rSnap * 0.55, 0.009 * S], [0, 0.010 * S]], lodSeg(12, 8)),
        matMetal
    );
    snapCap.rotation.x = Math.PI * 0.5;
    snapCap.position.set(0, -0.024 * S, strapSpanZ + 0.009 * S);
    flapOffset.add(snapCap);

    // 4. Optional Asymmetric Side Magazine / Speedloader Pouch (Structure Knob)
    if (hasMagPouch) {
        const pouchBridge = makeMesh('mag_pouch_bridge', makeRoundedBox(0.034 * S, 0.088 * S, 0.032 * S, 0.006 * S, 2, 2.4), matTrim);
        pouchBridge.position.set(L.pouchX - 0.028 * S, L.pouchY, L.pouchZ - 0.006 * S);
        packSwayPivot.add(pouchBridge);

        const pouchBody = markNamedPart(makeMesh(
            'side_mag_pouch',
            makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.009 * S, { segments: 2, smoothness: 2.5, taper: 0.92 }),
            matBody
        ));
        pouchBody.position.set(L.pouchX, L.pouchY, L.pouchZ);
        packSwayPivot.add(pouchBody);

        const pouchBand = makeMesh('mag_pouch_band', makeRoundedBox(L.pouchW * 1.08, 0.020 * S, L.pouchD * 1.08, 0.005 * S, 2, 2.4), matTrim);
        pouchBand.position.set(L.pouchX, L.pouchY - 0.012 * S, L.pouchZ);
        packSwayPivot.add(pouchBand);

        const pouchCap = makeMesh('mag_pouch_flap', makeRoundedBox(L.pouchW * 0.94, 0.036 * S, L.pouchD * 1.06, 0.007 * S, 2, 2.4), matTrim);
        pouchCap.position.set(L.pouchX, L.pouchY + L.pouchH * 0.44, L.pouchZ + 0.004 * S);
        packSwayPivot.add(pouchCap);

        const pouchStud = makeMesh('mag_pouch_stud', rivetGeo, matMetal);
        pouchStud.rotation.x = Math.PI * 0.5;
        pouchStud.position.set(L.pouchX, L.pouchY + L.pouchH * 0.36, L.pouchZ + L.pouchD * 0.56);
        packSwayPivot.add(pouchStud);

        const magBaseplate = makeMesh('spare_mag_baseplate', makeRoundedBox(L.pouchW * 0.72, 0.018 * S, L.pouchD * 0.72, 0.004 * S, 2, 2.3), matDarkMetal);
        magBaseplate.position.set(L.pouchX, L.pouchY + L.pouchH * 0.56, L.pouchZ);
        packSwayPivot.add(magBaseplate);

        addCollider({
            name: 'col_mag_pouch', type: 'box', parentNode: packSwayPivot,
            center: [L.pouchX, L.pouchY, L.pouchZ],
            halfExtents: [L.pouchW * 0.58, L.pouchH * 0.56, L.pouchD * 0.58], layer: 'equipment'
        });
    }

    // 5. Optional Drop-Leg Thigh Retention Strap & Buckle (Structure Knob)
    if (hasThighStrap) {
        const dropTab = markNamedPart(makeMesh(
            'thigh_drop_tab',
            makeRoundedBox(0.042 * S, 0.060 * S, 0.016 * S, 0.006 * S, 2, 2.4),
            matTrim
        ));
        dropTab.position.set(-0.010 * S, L.toeY - 0.022 * S, L.bodyCenterZ - 0.008 * S);
        packSwayPivot.add(dropTab);

        const tabRivet = makeMesh('thigh_tab_rivet', rivetGeo, matMetal);
        tabRivet.rotation.x = Math.PI * 0.5;
        tabRivet.position.set(-0.010 * S, L.toeY - 0.016 * S, L.bodyCenterZ + 0.001 * S);
        packSwayPivot.add(tabRivet);

        const swivelRing = markNamedPart(makeMesh(
            'thigh_swivel_ring',
            new THREE.TorusGeometry(L.rRing, 0.0048 * S, lodSeg(8, 6), lodSeg(16, 10)),
            matMetal
        ));
        swivelRing.position.set(-0.010 * S, L.toeY - 0.056 * S, L.bodyCenterZ - 0.008 * S);
        packSwayPivot.add(swivelRing);

        const thighStrapGeo = makeTaperedTube(
            [
                [-0.082 * S, L.toeY - 0.068 * S, L.bodyCenterZ - 0.054 * S],
                [-0.058 * S, L.toeY - 0.068 * S, L.bodyCenterZ - 0.014 * S],
                [-0.010 * S, L.toeY - 0.068 * S, L.bodyCenterZ - 0.004 * S],
                [0.046 * S, L.toeY - 0.068 * S, L.bodyCenterZ - 0.014 * S],
                [0.074 * S, L.toeY - 0.068 * S, L.bodyCenterZ - 0.054 * S]
            ],
            0.016 * S, lodSeg(18, 12), lodSeg(8, 6), { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] }
        );
        const thighStrap = markNamedPart(makeMesh('thigh_retention_strap', thighStrapGeo, matWebbing));
        packSwayPivot.add(thighStrap);

        const buckleFrame = markNamedPart(makeMesh(
            'thigh_quick_buckle',
            makeRecessedPanel(0.044 * S, 0.036 * S, 0.014 * S, 0.007 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' }),
            matMetal
        ));
        buckleFrame.position.set(0.022 * S, L.toeY - 0.068 * S, L.bodyCenterZ - 0.004 * S);
        packSwayPivot.add(buckleFrame);
    }

    // 6. Standard Sockets & Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('interior_socket', packSwayPivot, [0.004 * S, L.mouthY + 0.006 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addCollider({
        name: 'col_belt_paddle', type: 'box', parentNode: animGroup,
        center: [0, -0.025 * S, L.mountZ],
        halfExtents: [L.paddleW * 0.52, L.paddleH * 0.52, L.paddleD * 0.85], layer: 'equipment'
    });
    addCollider({
        name: 'col_holster_body', type: 'box', parentNode: packSwayPivot,
        center: [0, -0.095 * S, L.bodyCenterZ],
        halfExtents: [L.bodyWTop * 0.56, L.bodyH * 0.54, L.bodyDTop * 0.62], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}