// Asset: four_point_harness | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Host-envelope-aware 4-point tactical & motorsport safety harness with rotary camlock buckle and hinged dorsal D-ring.

export const meta = {
    id: 'four_point_harness',
    name: 'Four-Point Safety Harness',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'quick_release_buckle', 'tether_anchor'],
    sceneTags: ['harness', 'wearable', 'tactical', 'racing', 'safety', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'racing_crimson',
            options: ['racing_crimson', 'rescue_hi_vis', 'tactical_stealth']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasShoulderPads: { type: 'boolean', group: 'structure', default: true },
        hasAuxGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Racing Crimson Hero',
            values: {
                colorway: 'racing_crimson',
                pauldronsTier: 2,
                scale: 1.0,
                hasShoulderPads: true,
                hasAuxGear: true,
                openAmount: 0.0,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Minimal Tactical Rig',
            values: {
                colorway: 'tactical_stealth',
                pauldronsTier: 1,
                scale: 0.85,
                hasShoulderPads: false,
                hasAuxGear: false,
                openAmount: 0.0,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Heavy Rescue Full Kit',
            values: {
                colorway: 'rescue_hi_vis',
                pauldronsTier: 3,
                scale: 1.15,
                hasShoulderPads: true,
                hasAuxGear: true,
                openAmount: 0.0,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Night Rescue Unlatched',
            values: {
                colorway: 'rescue_hi_vis',
                pauldronsTier: 2,
                scale: 1.05,
                hasShoulderPads: true,
                hasAuxGear: true,
                openAmount: 0.75,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Stealth Low-Profile',
            values: {
                colorway: 'tactical_stealth',
                pauldronsTier: 2,
                scale: 1.0,
                hasShoulderPads: false,
                hasAuxGear: true,
                openAmount: 0.5,
                nightMode: false
            }
        }
    },
    relatedAssets: ['tactical_rescue_helmet', 'climbing_carabiner_kit', 'emergency_rescue_pack', 'racing_bucket_seat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['racing_crimson', 'rescue_hi_vis', 'tactical_stealth'], 'racing_crimson');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasShoulderPads = options.hasShoulderPads !== undefined ? Boolean(options.hasShoulderPads) : true;
    const hasAuxGear = options.hasAuxGear !== undefined ? Boolean(options.hasAuxGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, pauldronsTier, scale: S, hasShoulderPads, hasAuxGear, openAmount, nightMode });

    const PALETTES = {
        racing_crimson: {
            webbing: '#C93B4B',
            pad: '#2E333B',
            metal: '#B8C4D0',
            accent: '#D4A24C',
            led: '#FF9E2C'
        },
        rescue_hi_vis: {
            webbing: '#E88A25',
            pad: '#2E333B',
            metal: '#B8C4D0',
            accent: '#F2E54B',
            led: '#00E5FF'
        },
        tactical_stealth: {
            webbing: '#3B483E',
            pad: '#2A2E35',
            metal: '#525964',
            accent: '#D4A24C',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.racing_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const rawClr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const torsoHalfW = (rawClr.torsoHalfW || 0.215) * S;
    const torsoDepth = (rawClr.torsoDepth || 0.25) * S;
    const strapClear = Math.max(0.014 * S, (rawClr.strapClearance || 0.016) * S);
    const shoulderBridgeY = (rawClr.shoulderBridgeY || 0.22) * S;
    const backClearZ = Math.max(0.022 * S, (rawClr.backClearZ || 0.024) * S);

    const scaledClr = {
        ...rawClr,
        torsoHalfW,
        torsoDepth,
        shoulderBridgeY,
        strapClearance: strapClear,
        backClearZ
    };

    const L = strictLayout({
        S,
        torsoHalfW,
        torsoDepth,
        strapClear,
        shoulderBridgeY,
        backZ: backClearZ,
        frontZ: -(torsoDepth + strapClear + 0.018 * S),
        backCenterY: 0.02 * S,
        backPlateW: 0.19 * S,
        backPlateH: 0.23 * S,
        backPlateD: 0.032 * S,
        shoulderAnchorX: Math.min(torsoHalfW * 0.62, 0.135 * S),
        hipAnchorX: Math.min(torsoHalfW * 0.72, 0.155 * S),
        backTopY: 0.115 * S,
        backBotY: -0.105 * S,
        buckleY: -0.065 * S,
        rBuckle: 0.056 * S,
        rDial: 0.038 * S,
        buckleDepth: 0.032 * S,
        strapW: 0.044 * S,
        strapThick: 0.009 * S,
        rRing: 0.034 * S,
        rRivet: 0.0085 * S,
        hasShoulderPads,
        hasAuxGear
    });

    const matWebbing = makeMat('mat_harness_webbing', 'cloth_accent', {
        color: pal.webbing,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_harness_pad', 'secondary_trim', {
        color: pal.pad,
        roughness: 0.66,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matMetal = makeMat('mat_harness_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'knurled_grip'
    });
    const matDarkIron = makeMat('mat_harness_dark_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.85
    });
    const matAccent = makeMat('mat_harness_accent', 'primary_surface', {
        color: pal.accent,
        roughness: 0.42,
        metalness: 0.08
    });
    const matLed = makeMat('mat_harness_led', 'emissive_core', {
        color: pal.led,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.led,
        emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: pal.led,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.led,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalDialMat = makeCanvasDecal('decal_camlock_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#252A32';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.39, 0.35, Math.PI * 1.65);
        ctx.stroke();

        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.34, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.43, cy - h * 0.10);
        ctx.lineTo(cx + w * 0.26, cy - h * 0.12);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TURN', cx, cy - h * 0.06, w * 0.56);
        ctx.fillStyle = pal.webbing;
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('RELEASE', cx, cy + h * 0.10, w * 0.58);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.12
    });

    const decalSpecMat = makeCanvasDecal('decal_dorsal_spec', (ctx, w, h) => {
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = pal.accent;
        ctx.fillRect(18, 18, w - 36, 48);
        ctx.fillStyle = '#1E2229';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4-PT HARNESS', w * 0.5, 42, w - 52);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('RATED 22 kN', w * 0.5, h * 0.56, w - 48);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('EN361 · FIA 8853', w * 0.5, h * 0.78, w - 48);
    }, {
        width: 256,
        height: 160,
        roughness: 0.44,
        metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.racing_crimson;
        if (matByName.mat_harness_webbing) matByName.mat_harness_webbing.color.set(p.webbing);
        if (matByName.mat_harness_pad) matByName.mat_harness_pad.color.set(p.pad);
        if (matByName.mat_harness_metal) matByName.mat_harness_metal.color.set(p.metal);
        if (matByName.mat_harness_accent) matByName.mat_harness_accent.color.set(p.accent);
        if (matByName.mat_harness_led) {
            matByName.mat_harness_led.color.set(p.led);
            setDayEmissive(matByName.mat_harness_led, p.led, 0.28);
            setNightEmissive(matByName.mat_harness_led, p.led, 1.5);
        }
    });

    // ---- 1. Dorsal X-Junction Backplate & Hinged Fall-Arrest D-Ring ----
    const backPivot = markNamedPart(mountPivotAtLocal('harness_back_pivot', animGroup, [0, L.backCenterY, L.backZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const dorsalPlate = markNamedPart(makeMesh(
        'dorsal_backplate',
        makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.012 * S, 2, 2.4),
        matPad
    ));
    backPivot.add(dorsalPlate);

    const dorsalRecess = makeMesh(
        'dorsal_recess_bay',
        makeRecessedPanel(L.backPlateW * 0.74, L.backPlateH * 0.44, 0.016 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
        matDarkIron
    );
    dorsalRecess.position.set(0, -0.042 * S, L.backPlateD * 0.5 + 0.004 * S);
    backPivot.add(dorsalRecess);

    mountSurfaceDecal('dorsal_spec_decal', dorsalPlate, decalSpecMat, [L.backPlateW * 0.58, L.backPlateH * 0.30], {
        face: '+z',
        surfaceOffset: 0.014 * S,
        offsetUV: [0, -0.042 * S]
    });

    for (const [idx, [sx, sy]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
        const ear = makeMesh(
            `dorsal_anchor_ear_${idx + 1}`,
            makeRoundedBox(0.058 * S, 0.046 * S, 0.022 * S, 0.008 * S, 2, 2.3),
            matDarkIron
        );
        ear.position.set(sx * (L.backPlateW * 0.46), sy * (L.backPlateH * 0.42), 0.002 * S);
        ear.rotation.z = sx * sy * -0.45;
        backPivot.add(ear);

        const rivet = makeMesh(
            `dorsal_rivet_${idx + 1}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.006 * S], [L.rRivet * 0.6, 0.011 * S], [0, 0.011 * S]], 8),
            matMetal
        );
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(sx * (L.backPlateW * 0.42), sy * (L.backPlateH * 0.38), L.backPlateD * 0.5 - 0.002 * S);
        backPivot.add(rivet);
    }

    const dorsalClevis = makeMesh(
        'dorsal_clevis_bracket',
        makeRoundedBox(0.072 * S, 0.042 * S, 0.030 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    dorsalClevis.position.set(0, 0.056 * S, L.backPlateD * 0.5 + 0.006 * S);
    backPivot.add(dorsalClevis);

    const dorsalRingPivot = markNamedPart(mountPivotAtLocal('dorsal_ring_pivot', backPivot, [0, 0.056 * S, L.backPlateD * 0.5 + 0.016 * S], {
        role: 'tether_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 10] },
        defaultOpenRatio: openAmount
    }));
    const dorsalRingOffset = makeOffsetGroup(dorsalRingPivot, 'dorsal_ring_offset', {
        rot: [-openAmount * (Math.PI * 0.44), 0, 0]
    });

    const dRingPts = [
        [-L.rRing * 0.85, 0, 0],
        [L.rRing * 0.85, 0, 0],
        [L.rRing * 0.95, 0.028 * S, 0.008 * S],
        [L.rRing * 0.52, 0.068 * S, 0.014 * S],
        [0, 0.078 * S, 0.016 * S],
        [-L.rRing * 0.52, 0.068 * S, 0.014 * S],
        [-L.rRing * 0.95, 0.028 * S, 0.008 * S]
    ];
    dorsalRingOffset.add(markNamedPart(makeMesh(
        'dorsal_forged_dring',
        makeTaperedTube(dRingPts, 0.0085 * S, 18, 8, { closed: true }),
        matMetal
    )));

    const dRingCollar = makeMesh(
        'dorsal_dring_collar',
        makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3),
        matAccent
    );
    dRingCollar.position.set(0, 0.076 * S, 0.016 * S);
    dorsalRingOffset.add(dRingCollar);

    // ---- 2. Front Central Quick-Release Rotary Camlock Buckle ----
    const bucklePivot = markNamedPart(mountPivotAtLocal('camlock_buckle_pivot', animGroup, [0, L.buckleY, L.frontZ], {
        role: 'buckle_hub',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-8, 8], y: [-8, 8] }
    }));

    const buckleHousingGeo = makeLatheProfile([
        [0, -L.buckleDepth * 0.5],
        [L.rBuckle * 0.92, -L.buckleDepth * 0.5],
        [L.rBuckle, -L.buckleDepth * 0.34],
        [L.rBuckle, L.buckleDepth * 0.34],
        [L.rBuckle * 0.88, L.buckleDepth * 0.5],
        [0, L.buckleDepth * 0.5]
    ], 24);
    const buckleHousing = markNamedPart(makeMesh('camlock_housing', buckleHousingGeo, matDarkIron));
    buckleHousing.rotation.x = Math.PI * 0.5;
    bucklePivot.add(buckleHousing);

    const buckleBezelRing = makeMesh(
        'camlock_bezel_ring',
        makeTaperedTube(
            Array.from({ length: 16 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return [Math.cos(a) * L.rBuckle * 0.86, Math.sin(a) * L.rBuckle * 0.86, -L.buckleDepth * 0.44];
            }),
            0.0065 * S,
            20,
            6,
            { closed: true }
        ),
        matAccent
    );
    bucklePivot.add(buckleBezelRing);

    const dialPivot = markNamedPart(mountPivotAtLocal('camlock_dial_pivot', bucklePivot, [0, 0, -L.buckleDepth * 0.5], {
        role: 'release_dial',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-90, 90] },
        defaultOpenRatio: openAmount
    }));
    const dialOffset = makeOffsetGroup(dialPivot, 'camlock_dial_offset', {
        rot: [0, 0, -openAmount * (Math.PI * 0.42)]
    });

    const dialGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rDial * 0.90, -0.014 * S],
        [L.rDial, -0.006 * S],
        [L.rDial, 0.008 * S],
        [L.rDial * 0.86, 0.012 * S],
        [0, 0.012 * S]
    ], 20);
    const dialMesh = markNamedPart(makeMesh('camlock_release_dial', dialGeo, matMetal));
    dialMesh.rotation.x = Math.PI * 0.5;
    dialOffset.add(dialMesh);

    const dialGripBar = makeMesh(
        'camlock_dial_grip_bar',
        makeRoundedBox(L.rDial * 1.72, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4),
        matAccent
    );
    dialGripBar.position.set(0, 0, -0.010 * S);
    dialOffset.add(dialGripBar);

    mountSurfaceDecal('camlock_dial_decal', dialMesh, decalDialMat, [L.rDial * 1.62, L.rDial * 1.62], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S
    });

    // 4 Latch Tongues plugging into the 4 quadrants of the camlock hub
    const tongueSlide = openAmount * 0.018 * S;
    const quadrantDefs = [
        { tag: 'sh_l', sx: -1, sy: 1, ang: 0.65 },
        { tag: 'sh_r', sx: 1, sy: 1, ang: -0.65 },
        { tag: 'lap_l', sx: -1, sy: -1, ang: -0.42 },
        { tag: 'lap_r', sx: 1, sy: -1, ang: 0.42 }
    ];
    for (const q of quadrantDefs) {
        const dx = q.sx * (L.rBuckle * 0.98 + tongueSlide);
        const dy = q.sy * (L.rBuckle * 0.72 + tongueSlide * 0.6);
        const tongue = makeMesh(
            `camlock_tongue_${q.tag}`,
            makeRoundedBox(0.048 * S, 0.030 * S, 0.014 * S, 0.004 * S, 2, 2.3),
            matMetal
        );
        tongue.position.set(dx, dy, 0.002 * S);
        tongue.rotation.z = q.ang;
        bucklePivot.add(tongue);

        const releasePip = makeMesh(
            `camlock_pip_${q.tag}`,
            makeRoundedBox(0.014 * S, 0.008 * S, 0.016 * S, 0.002 * S, 2, 2.2),
            matAccent
        );
        releasePip.position.set(dx * 0.82, dy * 0.82, -0.004 * S);
        releasePip.rotation.z = q.ang;
        bucklePivot.add(releasePip);
    }

    // ---- 3. Four-Point Webbing Straps (2 Over-Shoulder + 2 Flank Lap) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;

        // Points 1 & 2: Torso-conformed over-shoulder straps (from dorsal backplate to front camlock)
        const shStart = [sgn * L.shoulderAnchorX, L.backCenterY + L.backTopY * 0.86, L.backZ];
        const shEnd = [sgn * L.rBuckle * 0.72, L.buckleY + L.rBuckle * 0.58, L.frontZ + 0.004 * S];
        const shStrapGeo = makeTorsoConformedStrap(scaledClr, shStart, shEnd, {
            mode: 'over_shoulder',
            clearance: L.strapClear,
            strapWidth: L.strapW,
            strapThick: L.strapThick,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${side}`, shStrapGeo, matWebbing)));

        // Points 3 & 4: Contoured flank lap straps wrapping around torso waist to lower camlock quadrants
        const flankX = L.torsoHalfW + L.strapClear + 0.014 * S;
        const midZ = -L.torsoDepth * 0.48;
        const lapPts = [
            [sgn * L.hipAnchorX, L.backCenterY + L.backBotY * 0.88, L.backZ],
            [sgn * (flankX * 0.92), L.backCenterY - 0.10 * S, -L.torsoDepth * 0.12],
            [sgn * flankX, L.buckleY - 0.025 * S, midZ],
            [sgn * (flankX * 0.82), L.buckleY - 0.032 * S, L.frontZ + 0.036 * S],
            [sgn * L.rBuckle * 0.78, L.buckleY - L.rBuckle * 0.56, L.frontZ + 0.004 * S]
        ];
        const lapStrapGeo = makeTaperedTube(lapPts, L.strapW * 0.5, 22, 8, {
            profile: 'strap',
            aspect: L.strapThick / L.strapW,
            normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`lap_strap_${side}`, lapStrapGeo, matWebbing)));

        // CNC Tension Adjuster Buckles on Front Chest & Side Lap
        const chestAdjPos = [sgn * (L.torsoHalfW * 0.52), L.buckleY + 0.14 * S, L.frontZ + 0.008 * S];
        const chestAdj = makeMesh(
            `chest_adjuster_${side}`,
            makeRoundedBox(0.056 * S, 0.040 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matMetal
        );
        chestAdj.position.set(chestAdjPos[0], chestAdjPos[1], chestAdjPos[2]);
        chestAdj.rotation.y = sgn * -0.18;
        animGroup.add(chestAdj);

        const chestAdjBar = makeMesh(
            `chest_adjuster_bar_${side}`,
            makeRoundedBox(0.044 * S, 0.010 * S, 0.020 * S, 0.003 * S, 2, 2.2),
            matDarkIron
        );
        chestAdjBar.position.set(chestAdjPos[0], chestAdjPos[1], chestAdjPos[2] - 0.003 * S);
        chestAdjBar.rotation.y = sgn * -0.18;
        animGroup.add(chestAdjBar);

        const lapAdj = makeMesh(
            `lap_adjuster_${side}`,
            makeRoundedBox(0.018 * S, 0.052 * S, 0.044 * S, 0.005 * S, 2, 2.3),
            matMetal
        );
        lapAdj.position.set(sgn * (flankX + 0.004 * S), L.buckleY - 0.025 * S, midZ);
        animGroup.add(lapAdj);

        // Optional Plush Ribbed Shoulder Pads (Structure Knob)
        if (hasShoulderPads) {
            const padX = sgn * (L.torsoHalfW * 0.62);
            const padPts = [
                [padX, L.shoulderBridgeY + 0.010 * S, -L.torsoDepth * 0.18],
                [padX * 0.96, L.shoulderBridgeY + 0.022 * S, -L.torsoDepth * 0.52],
                [padX * 0.88, L.shoulderBridgeY - 0.045 * S, -L.torsoDepth * 0.88],
                [padX * 0.80, L.buckleY + 0.195 * S, L.frontZ + 0.010 * S]
            ];
            const padMesh = markNamedPart(makeMesh(
                `shoulder_pad_${side}`,
                makeTaperedTube(padPts, [0.034 * S, 0.038 * S, 0.036 * S, 0.032 * S], 16, 10, {
                    profile: 'strap',
                    aspect: 0.42,
                    normalHint: [0, 0, -1]
                }),
                matPad
            ));
            animGroup.add(padMesh);

            const padStripe = makeMesh(
                `shoulder_pad_piping_${side}`,
                makeTaperedTube(padPts.slice(1), [0.011 * S, 0.011 * S, 0.009 * S], 12, 6, {
                    profile: 'ribbon',
                    aspect: 0.35,
                    normalHint: [0, 0, -1]
                }),
                matAccent
            );
            padStripe.position.set(0, 0.006 * S, -0.009 * S);
            animGroup.add(padStripe);
        }
    }

    // Horizontal Sternum Cross-Stabilizer Bar & Quick-Clip
    const sternumY = L.buckleY + 0.14 * S;
    const sternumZ = L.frontZ + 0.002 * S;
    const sternumHalfW = L.torsoHalfW * 0.50;
    const sternumStrap = makeStrutBetween(
        'sternum_cross_strap',
        [-sternumHalfW, sternumY, sternumZ],
        [sternumHalfW, sternumY, sternumZ],
        0.012 * S,
        matWebbing,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    sternumStrap.scale.z = 0.45;

    const sternumClip = makeMesh(
        'sternum_quick_clip',
        makeRoundedBox(0.046 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matDarkIron
    );
    sternumClip.position.set(0, sternumY, sternumZ - 0.004 * S);
    animGroup.add(sternumClip);

    // ---- 4. Asymmetric Narrative Gear (Structure Knob: hasAuxGear) ----
    const leftChestPos = [-L.torsoHalfW * 0.54, L.buckleY + 0.19 * S, L.frontZ - 0.008 * S];
    if (hasAuxGear) {
        // Anatomical Left (-X in back-mount space): Rescue Beacon / Comms Pod + Status LED
        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_clip_pivot', animGroup, leftChestPos, {
            role: 'aux_beacon',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 12], z: [-10, 10] }
        }));

        const beaconBody = markNamedPart(makeMesh(
            'rescue_beacon_body',
            makeRoundedBox(0.056 * S, 0.088 * S, 0.032 * S, 0.009 * S, 2, 2.4),
            matDarkIron
        ));
        beaconBody.position.set(0, 0, -0.014 * S);
        beaconPivot.add(beaconBody);

        const beaconGrille = makeMesh(
            'rescue_beacon_grille',
            makeRecessedPanel(0.038 * S, 0.034 * S, 0.010 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '-z' }),
            matPad
        );
        beaconGrille.position.set(0, -0.014 * S, -0.030 * S);
        beaconPivot.add(beaconGrille);

        const beaconAntenna = makeMesh(
            'rescue_beacon_antenna',
            makeTaperedTube([[0.018 * S, 0.036 * S, -0.014 * S], [0.022 * S, 0.115 * S, -0.012 * S]], [0.005 * S, 0.0025 * S], 8, 6),
            matDarkIron
        );
        beaconPivot.add(beaconAntenna);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', beaconPivot, [-0.012 * S, 0.022 * S, -0.031 * S], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        corePivot.add(makeMesh(
            'beacon_status_led',
            makeRoundedBox(0.016 * S, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.5),
            matLed,
            false
        ));

        // Anatomical Right (+X in back-mount space): Forged Utility Carabiner on Right Lap Strap
        const rightHipPos = [L.torsoHalfW + L.strapClear + 0.026 * S, L.buckleY - 0.052 * S, -L.torsoDepth * 0.42];
        const carabinerPts = [
            [0, 0.012 * S, -0.018 * S],
            [0.006 * S, 0.012 * S, 0.018 * S],
            [0.008 * S, -0.034 * S, 0.024 * S],
            [0.004 * S, -0.068 * S, 0.004 * S],
            [0, -0.058 * S, -0.020 * S]
        ];
        const carabiner = markNamedPart(makeMesh(
            'utility_carabiner_r',
            makeTaperedTube(carabinerPts, 0.0055 * S, 16, 6, { closed: true }),
            matAccent
        ));
        carabiner.position.set(rightHipPos[0], rightHipPos[1], rightHipPos[2]);
        animGroup.add(carabiner);

        const carabinerGate = makeMesh(
            'utility_carabiner_gate_r',
            makeRoundedBox(0.010 * S, 0.034 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matMetal
        );
        carabinerGate.position.set(rightHipPos[0] + 0.002 * S, rightHipPos[1] - 0.022 * S, rightHipPos[2] - 0.018 * S);
        animGroup.add(carabinerGate);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('dorsal_tether', dorsalRingOffset, [0, 0.078 * S, 0.016 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('chest_mount_l', animGroup, [leftChestPos[0], leftChestPos[1], leftChestPos[2] - 0.020 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_harness_back',
        type: 'box',
        parentNode: backPivot,
        center: [0, 0, 0.010 * S],
        halfExtents: [L.backPlateW * 0.56, L.backPlateH * 0.54, 0.032 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_harness_front',
        type: 'box',
        parentNode: bucklePivot,
        center: [0, 0, -0.006 * S],
        halfExtents: [L.rBuckle * 1.45, L.rBuckle * 1.35, 0.028 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_harness_shoulders',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.shoulderBridgeY * 0.85, -L.torsoDepth * 0.45],
        halfExtents: [L.torsoHalfW * 0.92, 0.065 * S, L.torsoDepth * 0.58],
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