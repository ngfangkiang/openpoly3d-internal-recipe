// Asset: alpine_climbing_harness | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Full/Sit Alpine Climbing Harness with Belay Loop, Gear Rack, Chalk Bag & Conformed Shoulder Straps

export const meta = {
    id: 'alpine_climbing_harness',
    name: 'Alpine Climbing Harness',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_chalk_bag', 'climbing_gear_rack'],
    sceneTags: ['climbing', 'harness', 'wearable', 'alpine', 'outdoor', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_cobalt', options: ['alpine_cobalt', 'rescue_crimson', 'summit_slate'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasChalkBag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Full Harness', values: { colorway: 'alpine_cobalt', strapMode: 'worn', pauldronsTier: 1, openAmount: 0.0, hasChalkBag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sport Sit Harness', values: { colorway: 'summit_slate', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasChalkBag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Expedition Rig', values: { colorway: 'rescue_crimson', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.25, hasChalkBag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Rescue Open', values: { colorway: 'rescue_crimson', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.75, hasChalkBag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crag Chalk Setup', values: { colorway: 'summit_slate', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.5, hasChalkBag: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alpine_ice_axe', 'mountaineer_helmet', 'climbing_rope_coil', 'expedition_carabiner_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_cobalt', 'rescue_crimson', 'summit_slate'], 'alpine_cobalt');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasChalkBag = options.hasChalkBag !== undefined ? Boolean(options.hasChalkBag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasChalkBag, nightMode, scale: S });

    const PALETTES = {
        alpine_cobalt: { webbing: '#2F6FD6', padding: '#2E333B', trim: '#FF9E2C', hardware: '#B8C4D0', accentMetal: '#D4A24C', beacon: '#00E5FF' },
        rescue_crimson: { webbing: '#C93B4B', padding: '#3A414A', trim: '#FFF6E5', hardware: '#D4A24C', accentMetal: '#B8C4D0', beacon: '#FF9E2C' },
        summit_slate: { webbing: '#3B8C5A', padding: '#2E333B', trim: '#E2C285', hardware: '#B8C4D0', accentMetal: '#D4A24C', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const torsoHalfW = (clr.torsoHalfW || 0.21) * S;
    const torsoDepth = (clr.torsoDepth || 0.24) * S;
    const strapClr = Math.max(0.020 * S, (clr.strapClearance || 0.022) * S);
    const beltRx = torsoHalfW + strapClr;
    const beltRz = torsoDepth * 0.5 + strapClr;
    const waistY = -0.14 * S;
    const torsoCenterZ = -torsoDepth * 0.5;
    const backZ = torsoCenterZ + beltRz;
    const frontZ = torsoCenterZ - beltRz;

    const L = strictLayout({
        S,
        torsoHalfW,
        torsoDepth,
        strapClr,
        beltRx,
        beltRz,
        waistY,
        torsoCenterZ,
        backZ,
        frontZ,
        beltH: 0.088 * S,
        beltThick: 0.022 * S,
        legY: waistY - 0.165 * S,
        legOffsetX: beltRx * 0.46,
        rLegX: beltRx * 0.40,
        rLegZ: beltRz * 0.64,
        rChalkBag: 0.056 * S,
        chalkBagH: 0.145 * S,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.25) * S
    });

    const matWebbing = makeMat('mat_harness_webbing', 'primary_surface', {
        color: pal.webbing, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPadding = makeMat('mat_harness_padding', 'cloth_accent', {
        color: pal.padding, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_harness_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.03, microKind: 'cloth'
    });
    const matHardware = makeMat('mat_harness_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccentMetal = makeMat('mat_harness_accent_metal', 'metal_hardware', {
        color: pal.accentMetal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_harness_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChalk = makeMat('mat_chalk_powder', 'stone_mineral', {
        color: '#EEF5FB', roughness: 0.91, metalness: 0.0
    });
    const matWood = makeMat('mat_brush_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBeacon = makeMat('mat_rescue_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.12,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_uiaa_spec_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242930';
        ctx.fillRect(10, 18, w - 20, h - 36);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 24, w - 32, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALPINE PRO', w * 0.5, 86, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('EN 12277 · 22kN', w * 0.5, 136, w - 48);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('UIAA CERTIFIED', w * 0.5, 184, w - 48);
    }, { width: 256, height: 224, roughness: 0.45, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
        if (matByName.mat_harness_webbing) matByName.mat_harness_webbing.color.set(p.webbing);
        if (matByName.mat_harness_padding) matByName.mat_harness_padding.color.set(p.padding);
        if (matByName.mat_harness_trim) matByName.mat_harness_trim.color.set(p.trim);
        if (matByName.mat_harness_hardware) matByName.mat_harness_hardware.color.set(p.hardware);
        if (matByName.mat_harness_accent_metal) matByName.mat_harness_accent_metal.color.set(p.accentMetal);
        if (matByName.mat_rescue_beacon) {
            matByName.mat_rescue_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_rescue_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_rescue_beacon, p.beacon, 1.5);
        }
    });

    const sampleEllipseLoop = (cx, cy, cz, rx, rz, count, yWaveAmp = 0) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            const yOff = yWaveAmp * Math.cos(a);
            pts.push([cx + Math.sin(a) * rx, cy + yOff, cz + Math.cos(a) * rz]);
        }
        return pts;
    };

    const harnessBody = markNamedPart(makeGroup('harness_waist_assembly'));
    animGroup.add(harnessBody);

    // 1. Primary Sculpted Padded Waist Belt + Outer Load-Bearing Webbing + Contrast Piping
    const padPts = sampleEllipseLoop(0, L.waistY, L.torsoCenterZ, L.beltRx, L.beltRz, 24, 0.012 * S);
    const waistPad = markNamedPart(makeMesh(
        'waist_belt_padding',
        makeTaperedTube(padPts, L.beltThick * 0.82, 40, 10, {
            closed: true, profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0]
        }),
        matPadding
    ));
    const webPts = sampleEllipseLoop(0, L.waistY, L.torsoCenterZ, L.beltRx + 0.009 * S, L.beltRz + 0.009 * S, 24, 0.008 * S);
    const waistWeb = markNamedPart(makeMesh(
        'waist_belt_webbing',
        makeTaperedTube(webPts, L.beltThick * 0.56, 40, 8, {
            closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0]
        }),
        matWebbing
    ));
    const trimPts = sampleEllipseLoop(0, L.waistY + 0.026 * S, L.torsoCenterZ, L.beltRx + 0.011 * S, L.beltRz + 0.011 * S, 24, 0.008 * S);
    const waistTrimTop = makeMesh(
        'waist_belt_trim_top',
        makeTaperedTube(trimPts, 0.006 * S, 36, 6, { closed: true }),
        matTrim
    );
    harnessBody.add(waistPad, waistWeb, waistTrimTop);

    // Rear Contoured Lumbar Support Plate + Spec Decal
    const lumbarPlate = markNamedPart(makeMesh(
        'lumbar_support_plate',
        makeRoundedBox(0.18 * S, 0.115 * S, 0.032 * S, 0.012 * S, 2, 2.5),
        matPadding
    ));
    lumbarPlate.position.set(0, L.waistY + 0.016 * S, L.backZ + 0.008 * S);
    harnessBody.add(lumbarPlate);

    const lumbarReinforce = makeMesh(
        'lumbar_webbing_patch',
        makeRoundedBox(0.145 * S, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.4),
        matWebbing
    );
    lumbarReinforce.position.set(0, L.waistY + 0.016 * S, L.backZ + 0.020 * S);
    harnessBody.add(lumbarReinforce);

    mountSurfaceDecal('uiaa_spec_decal', lumbarReinforce, matBadge, [0.092 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: harnessBody
    });

    // Dual Front-Side Speed-Adjust Anodized Buckles
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const ang = Math.PI - sgn * 0.42;
        const bx = Math.sin(ang) * (L.beltRx + 0.013 * S);
        const bz = L.torsoCenterZ + Math.cos(ang) * (L.beltRz + 0.013 * S);
        const buckleGrp = makeGroup(`waist_buckle_${tag}`);
        buckleGrp.position.set(bx, L.waistY, bz);
        buckleGrp.rotation.y = ang;
        const bFrame = makeMesh(
            `waist_buckle_frame_${tag}`,
            makeRecessedPanel(0.052 * S, 0.056 * S, 0.016 * S, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' }),
            matHardware
        );
        const bBar = makeMesh(
            `waist_buckle_bar_${tag}`,
            makeRoundedBox(0.009 * S, 0.044 * S, 0.014 * S, 0.003 * S, 2, 2.4),
            matAccentMetal
        );
        bBar.position.set(0, 0, 0.002 * S);
        const bKeeper = makeMesh(
            `waist_web_keeper_${tag}`,
            makeRoundedBox(0.016 * S, 0.050 * S, 0.020 * S, 0.004 * S, 2, 2.4),
            matTrim
        );
        bKeeper.position.set(sgn * 0.036 * S, 0, -0.002 * S);
        buckleGrp.add(bFrame, bBar, bKeeper);
        harnessBody.add(buckleGrp);
        if (idx === 1) {
            // Asymmetric Alpine Rescue LED Beacon clipped to right hip belt
            const beaconHousing = markNamedPart(makeMesh(
                'rescue_beacon_housing',
                makeRoundedBox(0.042 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5),
                matDarkMetal
            ));
            beaconHousing.position.set(L.beltRx + 0.016 * S, L.waistY + 0.018 * S, L.torsoCenterZ + 0.02 * S);
            beaconHousing.rotation.y = Math.PI * 0.5;
            const beaconLens = makeMesh(
                'rescue_beacon_lens',
                makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S, 2, 2.6),
                matBeacon,
                false
            );
            beaconLens.position.set(L.beltRx + 0.024 * S, L.waistY + 0.020 * S, L.torsoCenterZ + 0.02 * S);
            beaconLens.rotation.y = Math.PI * 0.5;
            harnessBody.add(beaconHousing, beaconLens);
        }
    }

    // 2. Front Tie-In Points, Belay Loop & Articulated HMS Locking Carabiner
    const upperTiePad = makeMesh(
        'front_tie_in_upper',
        makeRoundedBox(0.048 * S, 0.054 * S, 0.028 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    upperTiePad.position.set(0, L.waistY, L.frontZ - 0.010 * S);
    const lowerTiePad = makeMesh(
        'front_tie_in_lower',
        makeRoundedBox(0.052 * S, 0.042 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    lowerTiePad.position.set(0, L.legY + 0.036 * S, L.frontZ - 0.006 * S);
    harnessBody.add(upperTiePad, lowerTiePad);

    const belayLoopPts = [
        [0, L.waistY + 0.010 * S, L.frontZ - 0.006 * S],
        [0, L.waistY + 0.006 * S, L.frontZ - 0.042 * S],
        [0, L.legY + 0.032 * S, L.frontZ - 0.040 * S],
        [0, L.legY + 0.036 * S, L.frontZ - 0.004 * S]
    ];
    const belayLoop = markNamedPart(makeMesh(
        'front_belay_loop',
        makeTaperedTube(belayLoopPts, 0.011 * S, 22, 8, { closed: true, profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] }),
        matTrim
    ));
    harnessBody.add(belayLoop);

    const belayCarabinerPivot = markNamedPart(mountPivotAtLocal(
        'belay_carabiner_pivot',
        animGroup,
        [0, (L.waistY + L.legY) * 0.5 + 0.018 * S, L.frontZ - 0.044 * S],
        { role: 'carabiner_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-20, 20] } }
    ));
    const hmsBodyPts = [
        [-0.018 * S, 0.032 * S, 0],
        [-0.024 * S, -0.026 * S, 0],
        [0.0, -0.044 * S, 0],
        [0.022 * S, -0.024 * S, 0],
        [0.024 * S, 0.018 * S, 0],
        [0.004 * S, 0.038 * S, 0]
    ];
    const hmsBody = makeMesh(
        'belay_hms_spine',
        makeTaperedTube(hmsBodyPts, 0.0065 * S, 24, 8),
        matAccentMetal
    );
    belayCarabinerPivot.add(hmsBody);

    const carabinerGatePivot = markNamedPart(mountPivotAtLocal(
        'carabiner_gate_pivot',
        belayCarabinerPivot,
        [0.022 * S, -0.024 * S, 0],
        { role: 'carabiner_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 38] }, defaultOpenRatio: openAmount }
    ));
    const carabinerGateOffset = makeOffsetGroup(carabinerGatePivot, 'carabiner_gate_offset', {
        rot: [0, 0, openAmount * 0.55]
    });
    const gateShaft = makeMesh(
        'belay_hms_gate',
        makeTaperedTube([[0, 0, 0], [-0.016 * S, 0.058 * S, 0]], 0.0052 * S, 8, 6),
        matHardware
    );
    const gateSleeve = makeMesh(
        'belay_hms_screwlock',
        makeLatheProfile([
            [0, 0.012 * S], [0.0085 * S, 0.014 * S], [0.0085 * S, 0.044 * S], [0, 0.046 * S]
        ], 10),
        matDarkMetal
    );
    gateSleeve.position.set(-0.007 * S, 0.002 * S, 0);
    gateSleeve.rotation.z = 0.26;
    carabinerGateOffset.add(gateShaft, gateSleeve);

    // 3. Left & Right Padded Leg Loops + Front Bridge + Rear Elastic Risers
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const lx = sgn * L.legOffsetX;
        const legPadPts = sampleEllipseLoop(lx, L.legY, L.torsoCenterZ, L.rLegX, L.rLegZ, 20, 0.006 * S);
        const legPad = markNamedPart(makeMesh(
            `leg_loop_pad_${tag}`,
            makeTaperedTube(legPadPts, 0.014 * S, 32, 8, {
                closed: true, profile: 'strap', aspect: 1.9, normalHint: [0, 1, 0]
            }),
            matPadding
        ));
        const legWebPts = sampleEllipseLoop(lx, L.legY, L.torsoCenterZ, L.rLegX + 0.006 * S, L.rLegZ + 0.006 * S, 20, 0.004 * S);
        const legWeb = makeMesh(
            `leg_loop_web_${tag}`,
            makeTaperedTube(legWebPts, 0.009 * S, 32, 8, {
                closed: true, profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0]
            }),
            matWebbing
        );
        // Front leg-to-bridge tie strap
        const frontLegStrap = makeMesh(
            `leg_front_riser_${tag}`,
            makeTaperedTube([
                [0, L.legY + 0.036 * S, L.frontZ - 0.004 * S],
                [lx * 0.55, L.legY + 0.020 * S, L.torsoCenterZ - L.rLegZ - 0.006 * S],
                [lx, L.legY + 0.008 * S, L.torsoCenterZ - L.rLegZ]
            ], 0.010 * S, 12, 6, { profile: 'strap', aspect: 1.4, normalHint: [0, 0, -1] }),
            matWebbing
        );
        // Rear elastic riser strap + drop-seat clip
        const rearRiser = makeMesh(
            `leg_rear_riser_${tag}`,
            makeTaperedTube([
                [lx * 0.92, L.waistY - 0.018 * S, L.backZ - 0.004 * S],
                [lx * 0.96, (L.waistY + L.legY) * 0.5, L.torsoCenterZ + L.rLegZ + 0.012 * S],
                [lx, L.legY + 0.008 * S, L.torsoCenterZ + L.rLegZ]
            ], 0.0075 * S, 12, 6, { profile: 'strap', aspect: 1.3, normalHint: [0, 0, 1] }),
            matPadding
        );
        const riserClip = makeMesh(
            `leg_riser_clip_${tag}`,
            makeRoundedBox(0.022 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.4),
            matDarkMetal
        );
        riserClip.position.set(lx * 0.95, (L.waistY + L.legY) * 0.5, L.torsoCenterZ + L.rLegZ + 0.014 * S);
        // Leg loop adjust buckle
        const legBuckle = makeMesh(
            `leg_buckle_${tag}`,
            makeRoundedBox(0.030 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.4),
            matHardware
        );
        legBuckle.position.set(lx + sgn * (L.rLegX + 0.008 * S), L.legY, L.torsoCenterZ);
        legBuckle.rotation.y = sgn * Math.PI * 0.5;

        harnessBody.add(legPad, legWeb, frontLegStrap, rearRiser, riserClip, legBuckle);
    }

    // 4. Four Rigid Color-Coded Gear Loops + Asymmetric Climbing Hardware Rack
    const buildQuickdraw = (namePrefix, anchorPos, yawRad) => {
        const grp = makeGroup(namePrefix);
        grp.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
        grp.rotation.set((rand() - 0.5) * 0.08, yawRad, (rand() - 0.5) * 0.10);
        const topBiner = makeMesh(
            `${namePrefix}_top_biner`,
            makeTaperedTube([
                [-0.011 * S, 0.004 * S, 0], [-0.013 * S, -0.028 * S, 0],
                [0.011 * S, -0.028 * S, 0], [0.011 * S, 0.004 * S, 0]
            ], 0.0038 * S, 16, 6, { closed: true }),
            matHardware
        );
        const dogbone = makeMesh(
            `${namePrefix}_dogbone`,
            makeRoundedBox(0.016 * S, 0.072 * S, 0.007 * S, 0.003 * S, 2, 2.4),
            matTrim
        );
        dogbone.position.set(0, -0.058 * S, 0);
        const botBiner = makeMesh(
            `${namePrefix}_bot_biner`,
            makeTaperedTube([
                [-0.011 * S, -0.088 * S, 0], [-0.013 * S, -0.122 * S, 0],
                [0.011 * S, -0.122 * S, 0], [0.011 * S, -0.088 * S, 0]
            ], 0.0038 * S, 16, 6, { closed: true }),
            matAccentMetal
        );
        grp.add(topBiner, dogbone, botBiner);
        return grp;
    };

    const gearLoopSpecs = [
        { tag: 'fl', sgn: -1, a0: -2.05, a1: -1.35 },
        { tag: 'rl', sgn: -1, a0: -1.10, a1: -0.45 },
        { tag: 'fr', sgn: 1, a0: 1.35, a1: 2.05 },
        { tag: 'rr', sgn: 1, a0: 0.45, a1: 1.10 }
    ];
    for (const gl of gearLoopSpecs) {
        const aMid = (gl.a0 + gl.a1) * 0.5;
        const p0 = [Math.sin(gl.a0) * (L.beltRx + 0.006 * S), L.waistY - 0.004 * S, L.torsoCenterZ + Math.cos(gl.a0) * (L.beltRz + 0.006 * S)];
        const p1 = [Math.sin(aMid) * (L.beltRx + 0.044 * S), L.waistY - 0.036 * S, L.torsoCenterZ + Math.cos(aMid) * (L.beltRz + 0.044 * S)];
        const p2 = [Math.sin(gl.a1) * (L.beltRx + 0.006 * S), L.waistY - 0.004 * S, L.torsoCenterZ + Math.cos(gl.a1) * (L.beltRz + 0.006 * S)];
        const loopMesh = markNamedPart(makeMesh(
            `gear_loop_${gl.tag}`,
            makeTaperedTube([p0, p1, p2], 0.0065 * S, 16, 6),
            matTrim
        ));
        harnessBody.add(loopMesh);

        if (gl.tag === 'fl' || gl.tag === 'rl') {
            harnessBody.add(buildQuickdraw(`quickdraw_${gl.tag}`, p1, gl.sgn * Math.PI * 0.5));
        } else if (gl.tag === 'fr') {
            // Forged Figure-8 Belay / Rappel Descender on front-right loop
            const fig8Grp = makeGroup('figure8_descender_grp');
            fig8Grp.position.set(p1[0], p1[1], p1[2]);
            fig8Grp.rotation.set(0.05, Math.PI * 0.45, -0.06);
            const fig8TopRing = makeMesh(
                'figure8_small_ring',
                makeTaperedTube(sampleEllipseLoop(0, -0.016 * S, 0, 0.014 * S, 0.004 * S, 14), 0.0052 * S, 18, 6, { closed: true }),
                matAccentMetal
            );
            fig8TopRing.rotation.x = Math.PI * 0.5;
            const fig8BigRing = makeMesh(
                'figure8_large_ring',
                makeTaperedTube(sampleEllipseLoop(0, -0.064 * S, 0, 0.026 * S, 0.004 * S, 18), 0.0062 * S, 22, 6, { closed: true }),
                matAccentMetal
            );
            fig8BigRing.rotation.x = Math.PI * 0.5;
            const fig8Neck = makeStrutBetween('figure8_neck', [0, -0.028 * S, 0], [0, -0.042 * S, 0], 0.0085 * S, matAccentMetal, { embed: 0.008 * S, parent: fig8Grp });
            fig8Grp.add(fig8TopRing, fig8BigRing, fig8Neck);
            harnessBody.add(fig8Grp);
        } else if (gl.tag === 'rr') {
            // Climbing Nut / Chock Rack (3 anodized wedge nuts on a wire loop)
            const nutGrp = makeGroup('climbing_nut_rack');
            nutGrp.position.set(p1[0], p1[1], p1[2]);
            nutGrp.rotation.set(-0.04, Math.PI * 0.35, 0.06);
            const nutBiner = makeMesh(
                'nut_rack_biner',
                makeTaperedTube([
                    [-0.012 * S, 0.004 * S, 0], [-0.014 * S, -0.026 * S, 0],
                    [0.012 * S, -0.026 * S, 0], [0.012 * S, 0.004 * S, 0]
                ], 0.0036 * S, 14, 6, { closed: true }),
                matDarkMetal
            );
            nutGrp.add(nutBiner);
            const nutMats = [matHardware, matAccentMetal, matWebbing];
            for (let n = 0; n < 3; n++) {
                const nOffX = (n - 1) * 0.014 * S;
                const nLen = (0.048 + n * 0.012) * S;
                makeStrutBetween(`nut_wire_${n + 1}`, [0, -0.024 * S, 0], [nOffX, -0.024 * S - nLen, 0], 0.0018 * S, matDarkMetal, { embed: 0.004 * S, parent: nutGrp });
                const wedge = makeMesh(
                    `nut_wedge_${n + 1}`,
                    makeRoundedBox((0.013 + n * 0.003) * S, (0.018 + n * 0.003) * S, (0.010 + n * 0.002) * S, 0.0025 * S, 2, 2.3, 0.78),
                    nutMats[n]
                );
                wedge.position.set(nOffX, -0.028 * S - nLen, 0);
                nutGrp.add(wedge);
            }
            harnessBody.add(nutGrp);
        }
    }

    // 5. Rear Pack Sway Pivot (Chalk Bag or Compact Rescue Pod + Hinged Lid)
    const packSwayPivot = markNamedPart(mountPivotAtLocal(
        'pack_sway_pivot',
        animGroup,
        [0, L.waistY + 0.028 * S, L.backZ + 0.026 * S],
        { role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] } }
    ));

    // Rear Haul Loop + Clip Anchor connecting pack_sway_pivot to lumbar plate
    const haulLoop = makeMesh(
        'rear_haul_loop',
        makeTaperedTube([
            [-0.026 * S, 0.004 * S, -0.006 * S],
            [0, -0.016 * S, 0.024 * S],
            [0.026 * S, 0.004 * S, -0.006 * S]
        ], 0.0065 * S, 12, 6),
        matTrim
    );
    const rearClipBiner = makeMesh(
        'rear_chalk_clip',
        makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4),
        matHardware
    );
    rearClipBiner.position.set(0, -0.012 * S, 0.026 * S);
    packSwayPivot.add(haulLoop, rearClipBiner);

    let flapLidOffset = null;
    if (hasChalkBag) {
        const bagCenterY = -0.095 * S;
        const bagCenterZ = 0.068 * S;
        const chalkBagBody = markNamedPart(makeMesh(
            'chalk_bag_body',
            makeLatheProfile([
                [0, -L.chalkBagH * 0.5],
                [L.rChalkBag * 0.86, -L.chalkBagH * 0.48],
                [L.rChalkBag * 0.98, -L.chalkBagH * 0.15],
                [L.rChalkBag * 1.02, L.chalkBagH * 0.34],
                [L.rChalkBag * 0.94, L.chalkBagH * 0.48],
                [0, L.chalkBagH * 0.46]
            ], 18),
            matWebbing
        ));
        chalkBagBody.position.set(0, bagCenterY, bagCenterZ);

        const chalkRimCollar = makeMesh(
            'chalk_bag_fleece_rim',
            makeTaperedTube(sampleEllipseLoop(0, bagCenterY + L.chalkBagH * 0.46, bagCenterZ, L.rChalkBag * 0.96, L.rChalkBag * 0.96, 18), 0.011 * S, 22, 8, { closed: true }),
            matPadding
        );
        const chalkInterior = makeMesh(
            'chalk_powder_fill',
            makeLatheProfile([
                [0, 0], [L.rChalkBag * 0.80, 0.004 * S], [L.rChalkBag * 0.72, 0.012 * S], [0, 0.014 * S]
            ], 14),
            matChalk
        );
        chalkInterior.position.set(0, bagCenterY + L.chalkBagH * 0.44, bagCenterZ);

        const chalkBand = makeMesh(
            'chalk_bag_trim_band',
            makeTaperedTube(sampleEllipseLoop(0, bagCenterY - 0.005 * S, bagCenterZ, L.rChalkBag * 1.03, L.rChalkBag * 1.03, 18), 0.007 * S, 22, 6, { closed: true }),
            matTrim
        );

        // Side Bouldering Brush tucked into chalk bag holder loop
        const brushLoop = makeMesh(
            'chalk_brush_loop',
            makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.4),
            matTrim
        );
        brushLoop.position.set(L.rChalkBag + 0.005 * S, bagCenterY + 0.012 * S, bagCenterZ);
        const brushHandle = markNamedPart(makeMesh(
            'bouldering_brush_handle',
            makeRoundedBox(0.014 * S, 0.135 * S, 0.011 * S, 0.004 * S, 2, 2.4),
            matWood
        ));
        brushHandle.position.set(L.rChalkBag + 0.008 * S, bagCenterY + 0.018 * S, bagCenterZ);
        brushHandle.rotation.z = -0.10;
        const brushBristles = makeMesh(
            'bouldering_brush_bristles',
            makeRoundedBox(0.018 * S, 0.036 * S, 0.015 * S, 0.003 * S, 2, 2.3),
            matChalk
        );
        brushBristles.position.set(L.rChalkBag + 0.018 * S, bagCenterY + 0.072 * S, bagCenterZ);
        brushBristles.rotation.z = -0.10;

        packSwayPivot.add(chalkBagBody, chalkRimCollar, chalkInterior, chalkBand, brushLoop, brushHandle, brushBristles);

        // Hinged Chalk Bag Weather Flap
        const flapLidPivot = markNamedPart(mountPivotAtLocal(
            'flap_lid_pivot',
            packSwayPivot,
            [0, bagCenterY + L.chalkBagH * 0.50, bagCenterZ - L.rChalkBag * 0.90],
            { role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount }
        ));
        flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.65, 0, 0] });
        const lidCap = makeMesh(
            'chalk_bag_lid_cap',
            makeRoundedBox(L.rChalkBag * 2.02, 0.022 * S, L.rChalkBag * 1.98, 0.009 * S, 2, 2.5),
            matPadding
        );
        lidCap.position.set(0, 0.010 * S, L.rChalkBag * 0.90);
        const cordToggle = makeMesh(
            'chalk_drawstring_toggle',
            makeRoundedBox(0.020 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.5),
            matTrim
        );
        cordToggle.position.set(0, 0.018 * S, L.rChalkBag * 1.88);
        flapLidOffset.add(lidCap, cordToggle);
    } else {
        // Compact Rear Utility Pod when chalk bag is removed
        const podBody = markNamedPart(makeMesh(
            'compact_utility_pod',
            makeRecessedPanel(0.095 * S, 0.078 * S, 0.044 * S, 0.010 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }),
            matPadding
        ));
        podBody.position.set(0, -0.052 * S, 0.042 * S);
        packSwayPivot.add(podBody);

        const flapLidPivot = markNamedPart(mountPivotAtLocal(
            'flap_lid_pivot',
            packSwayPivot,
            [0, -0.014 * S, 0.020 * S],
            { role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount }
        ));
        flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.55, 0, 0] });
        const podLid = makeMesh(
            'utility_pod_lid',
            makeRoundedBox(0.098 * S, 0.018 * S, 0.048 * S, 0.006 * S, 2, 2.4),
            matWebbing
        );
        podLid.position.set(0, 0.008 * S, 0.022 * S);
        flapLidOffset.add(podLid);
    }

    // 6. Optional Worn Over-Shoulder Full-Body Alpine Chest Harness Straps
    if (strapMode === 'worn') {
        const dorsalPlate = markNamedPart(makeMesh(
            'dorsal_anchor_plate',
            makeRoundedBox(0.115 * S, 0.095 * S, 0.024 * S, 0.010 * S, 2, 2.5),
            matPadding
        ));
        dorsalPlate.position.set(0, 0.065 * S, L.backZ + 0.010 * S);
        const dorsalDRing = markNamedPart(makeMesh(
            'dorsal_fall_arrest_ring',
            makeTaperedTube([
                [-0.028 * S, 0.045 * S, L.backZ + 0.024 * S],
                [-0.032 * S, 0.088 * S, L.backZ + 0.034 * S],
                [0, 0.106 * S, L.backZ + 0.038 * S],
                [0.032 * S, 0.088 * S, L.backZ + 0.034 * S],
                [0.028 * S, 0.045 * S, L.backZ + 0.024 * S]
            ], 0.0068 * S, 20, 8, { closed: true }),
            matDarkMetal
        ));
        const dorsalSpineStrap = makeMesh(
            'dorsal_spine_webbing',
            makeRoundedBox(0.046 * S, 0.21 * S, 0.014 * S, 0.005 * S, 2, 2.4),
            matWebbing
        );
        dorsalSpineStrap.position.set(0, (L.waistY + 0.065 * S) * 0.5, L.backZ + 0.012 * S);
        harnessBody.add(dorsalPlate, dorsalDRing, dorsalSpineStrap);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const startAnchor = [sgn * 0.038 * S, 0.075 * S, L.backZ + 0.012 * S];
            const endAnchor = [sgn * L.beltRx * 0.44, L.waistY + 0.024 * S, L.frontZ - 0.006 * S];
            const shoulderStrap = markNamedPart(makeMesh(
                `shoulder_harness_strap_${tag}`,
                makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                    mode: 'over_shoulder',
                    strapWidth: 0.036 * S,
                    strapThick: 0.010 * S,
                    inBackMountSpace: true,
                    zeroOrigin: false
                }),
                matWebbing
            ));
            const chestAdjuster = makeMesh(
                `chest_strap_adjuster_${tag}`,
                makeRoundedBox(0.040 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.4),
                matHardware
            );
            chestAdjuster.position.set(sgn * L.beltRx * 0.44, L.waistY + 0.145 * S, L.frontZ - 0.010 * S);
            harnessBody.add(shoulderStrap, chestAdjuster);
        }

        // Front Sternum Cross-Strap + Quick Clip
        const sternumStrap = makeMesh(
            'front_sternum_strap',
            makeRoundedBox(L.beltRx * 0.92, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4),
            matTrim
        );
        sternumStrap.position.set(0, L.waistY + 0.175 * S, L.frontZ - 0.014 * S);
        const sternumClip = makeMesh(
            'front_sternum_clip',
            makeRoundedBox(0.038 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4),
            matAccentMetal
        );
        sternumClip.position.set(0, L.waistY + 0.175 * S, L.frontZ - 0.018 * S);
        harnessBody.add(sternumStrap, sternumClip);
    } else {
        // Compact tucked shoulder-loop keeper tabs on lumbar plate
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const tuckTab = makeMesh(
                `tucked_strap_tab_${tag}`,
                makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4),
                matTrim
            );
            tuckTab.position.set(sgn * 0.056 * S, L.waistY + 0.052 * S, L.backZ + 0.014 * S);
            harnessBody.add(tuckTab);
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('belt_pouch_l', animGroup, [-(L.beltRx + 0.036 * S), L.waistY, L.torsoCenterZ], [0, -Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    if (flapLidOffset) {
        addSocket('top_stack', flapLidOffset, [0, 0.024 * S, hasChalkBag ? L.rChalkBag * 0.90 : 0.022 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addCollider({
        name: 'col_harness_waist',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.waistY + L.legY) * 0.5, L.torsoCenterZ],
        halfExtents: [L.beltRx + 0.045 * S, 0.18 * S, L.beltRz + 0.045 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_chalk_pack',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, hasChalkBag ? -0.095 * S : -0.052 * S, hasChalkBag ? 0.068 * S : 0.042 * S],
        halfExtents: [0.072 * S, hasChalkBag ? 0.085 * S : 0.050 * S, 0.068 * S],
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