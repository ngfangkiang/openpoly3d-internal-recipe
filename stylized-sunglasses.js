// Asset: stylized_sunglasses | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Host-envelope clearance, 3 frame silhouettes, foldable temple_l/r_pivot, glacier shields, night optics.

export const meta = {
    id: 'stylized_sunglasses',
    name: 'Stylized Sunglasses',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'foldable_temples'],
    sceneTags: ['sunglasses', 'eyewear', 'face_wear', 'wearable', 'fashion'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_tortoise', options: ['classic_tortoise', 'aviator_gold', 'cyber_neon'] },
        frameStyle: { type: 'select', group: 'structure', default: 'wayfarer', options: ['wayfarer', 'aviator', 'round_retro'] },
        hasSideShields: { type: 'boolean', group: 'structure', default: false },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Wayfarer', values: { colorway: 'classic_tortoise', frameStyle: 'wayfarer', hasSideShields: false, fitClearance: 1.0, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Retro', values: { colorway: 'classic_tortoise', frameStyle: 'round_retro', hasSideShields: false, fitClearance: 0.9, foldAmount: 0.85, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Glacier Aviator', values: { colorway: 'aviator_gold', frameStyle: 'aviator', hasSideShields: true, fitClearance: 1.2, foldAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Night Optics', values: { colorway: 'cyber_neon', frameStyle: 'wayfarer', hasSideShields: true, fitClearance: 1.05, foldAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Round Explorer', values: { colorway: 'aviator_gold', frameStyle: 'round_retro', hasSideShields: true, fitClearance: 1.1, foldAmount: 0.35, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bucket_sun_hat', 'tactical_visor_goggles', 'vintage_leather_backpack', 'silk_neck_scarf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_tortoise', 'aviator_gold', 'cyber_neon'], 'classic_tortoise');
    const frameStyle = pick(options.frameStyle, ['wayfarer', 'aviator', 'round_retro'], 'wayfarer');
    const hasSideShields = Boolean(options.hasSideShields);
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, frameStyle, hasSideShields, fitClearance, foldAmount, nightMode, scale: S });

    const PALETTES = {
        classic_tortoise: { frame: '#5A3A22', hardware: '#D4A24C', earTip: '#2E333B', shield: '#6E4726', lens: '#263834', accent: '#FF9E2C' },
        aviator_gold: { frame: '#D4A24C', hardware: '#E5BE70', earTip: '#4A3222', shield: '#5A3A22', lens: '#2B4C3F', accent: '#FFF6E5' },
        cyber_neon: { frame: '#2E333B', hardware: '#B8C4D0', earTip: '#1E2228', shield: '#3A414A', lens: '#1B5E8C', accent: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_tortoise;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfW = (clr.templeHalfW || 0.175) * S;
    const templeLen = (clr.templeLen || 0.245) * S;
    const bridgeHalfW = 0.024 * S;
    const rimOuterEdgeX = templeHalfW - 0.015 * S;
    const lensCenterX = (bridgeHalfW + rimOuterEdgeX) * 0.5;
    const lensOuterHalfW = Math.max(0.042 * S, (rimOuterEdgeX - bridgeHalfW) * 0.5);
    const aspectH = frameStyle === 'aviator' ? 0.88 : frameStyle === 'round_retro' ? 0.96 : 0.78;
    const lensOuterHalfH = lensOuterHalfW * aspectH;

    const L = strictLayout({
        S,
        templeHalfW,
        templeLen,
        bridgeHalfW,
        lensCenterX,
        lensOuterHalfW,
        lensOuterHalfH,
        rimWall: 0.011 * S,
        rimDepth: 0.016 * S,
        rimBevel: 0.0028 * S,
        lensThick: 0.006 * S,
        hingeY: lensOuterHalfH * 0.44,
        hingeZ: -0.016 * S,
        endpieceW: 0.022 * S,
        endpieceH: 0.020 * S,
        endpieceD: 0.018 * S,
        templeStraightLen: templeLen * 0.74,
        templeDropY: 0.048 * S,
        rBridgeTube: 0.0055 * S,
        rBrowTube: 0.0042 * S,
        rPadArm: 0.0028 * S,
        rHingeBarrel: 0.0052 * S,
        rTempleShaft: 0.0072 * S,
        rEarTip: 0.0086 * S
    });

    const matFrame = makeMat('mat_frame_primary', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.08, hdrMetalness: 0.35, clearcoat: 0.25, clearcoatRoughness: 0.22
    });
    const matHardware = makeMat('mat_hinge_metal', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEarTip = makeMat('mat_ear_tip', 'secondary_trim', {
        color: pal.earTip, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matShield = makeMat('mat_side_shield', 'cloth_accent', {
        color: pal.shield, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matLens = makeMat('mat_lens_tint', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.78,
        side: THREE.FrontSide, depthWrite: false, clearcoat: 0.6, clearcoatRoughness: 0.08
    });
    const matAccent = makeMat('mat_hud_accent', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_temple_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#22262C';
        ctx.beginPath();
        ctx.roundRect(12, 56, w - 24, h - 112, 24);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(54, h * 0.5, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('UV400', 86, h * 0.5 + 2, w - 110);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_tortoise;
        if (matByName.mat_frame_primary) matByName.mat_frame_primary.color.set(p.frame);
        if (matByName.mat_hinge_metal) matByName.mat_hinge_metal.color.set(p.hardware);
        if (matByName.mat_ear_tip) matByName.mat_ear_tip.color.set(p.earTip);
        if (matByName.mat_side_shield) matByName.mat_side_shield.color.set(p.shield);
        if (matByName.mat_lens_tint) matByName.mat_lens_tint.color.set(p.lens);
        if (matByName.mat_hud_accent) {
            matByName.mat_hud_accent.color.set(p.accent);
            setDayEmissive(matByName.mat_hud_accent, p.accent, 0.15);
            setNightEmissive(matByName.mat_hud_accent, p.accent, 1.35);
        }
    });

    function buildLensContour(halfW, halfH, sgn, inset = 0, reverse = false) {
        const w = Math.max(0.01 * S, halfW - inset);
        const h = Math.max(0.01 * S, halfH - inset);
        const pts = [];
        const segs = 20;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            let px = Math.cos(a) * w;
            let py = Math.sin(a) * h;
            if (frameStyle === 'wayfarer') {
                const ca = Math.cos(a);
                const sa = Math.sin(a);
                px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * w;
                py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.76) * h;
                if (py > 0) px += sgn * 0.08 * w * (py / h);
                if (py < 0) px *= 0.90;
            } else if (frameStyle === 'aviator') {
                if (py < 0) {
                    const drop = Math.abs(py) / h;
                    px += sgn * 0.18 * w * drop;
                    py *= 1.06;
                } else {
                    py *= 0.88;
                }
            }
            pts.push([px, py]);
        }
        return reverse ? pts.reverse() : pts;
    }

    const frontGroup = markNamedPart(animGroup);

    // Nose bridge arch connecting left & right rims
    const bridgePts = [
        [-L.bridgeHalfW - 0.010 * S, L.lensOuterHalfH * 0.24, 0],
        [-L.bridgeHalfW * 0.5, L.lensOuterHalfH * 0.36, 0.005 * S],
        [0, L.lensOuterHalfH * 0.40, 0.007 * S],
        [L.bridgeHalfW * 0.5, L.lensOuterHalfH * 0.36, 0.005 * S],
        [L.bridgeHalfW + 0.010 * S, L.lensOuterHalfH * 0.24, 0]
    ];
    frontGroup.add(markNamedPart(makeMesh(
        'nose_bridge_arch',
        makeTaperedTube(bridgePts, [L.rBridgeTube * 0.95, L.rBridgeTube * 1.15, L.rBridgeTube * 1.15, L.rBridgeTube * 0.95], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        frameStyle === 'aviator' ? matHardware : matFrame
    )));

    // Double brow bar & crest clasp for aviator or glacier-shield builds
    if (frameStyle === 'aviator' || hasSideShields) {
        const browY = L.lensOuterHalfH * 0.82;
        const browPts = [
            [-L.lensCenterX * 0.88, browY, 0.002 * S],
            [-L.bridgeHalfW, browY + 0.005 * S, 0.006 * S],
            [0, browY + 0.007 * S, 0.008 * S],
            [L.bridgeHalfW, browY + 0.005 * S, 0.006 * S],
            [L.lensCenterX * 0.88, browY, 0.002 * S]
        ];
        frontGroup.add(markNamedPart(makeMesh(
            'brow_bar_top',
            makeTaperedTube(browPts, L.rBrowTube, 14, 8),
            matHardware
        )));
        const crest = markNamedPart(makeMesh('bridge_crest_plate', makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.4), matHardware));
        crest.position.set(0, browY + 0.007 * S, 0.009 * S);
        frontGroup.add(crest);
    }

    // Left (+X) and Right (-X) rims, lenses, nose pads, endpieces, side shields, and articulated temples
    const barrelProfile = [
        [0, -0.008 * S],
        [L.rHingeBarrel, -0.008 * S],
        [L.rHingeBarrel, 0.008 * S],
        [0, 0.008 * S]
    ];
    const pinProfile = [
        [0, -0.011 * S],
        [L.rHingeBarrel * 0.58, -0.011 * S],
        [L.rHingeBarrel * 0.58, 0.011 * S],
        [0, 0.011 * S]
    ];

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const rimOuter = buildLensContour(L.lensOuterHalfW, L.lensOuterHalfH, sgn, 0, false);
        const rimInner = buildLensContour(L.lensOuterHalfW, L.lensOuterHalfH, sgn, L.rimWall, true);
        const rimGeo = makeBeveledExtrude(rimOuter, L.rimDepth, L.rimBevel, {
            axis: 'z', holes: [rimInner], bevelSegments: 2, smoothBevel: true
        });
        const rimMesh = markNamedPart(makeMesh(`lens_rim_${tag}`, rimGeo, matFrame));
        rimMesh.position.set(sgn * L.lensCenterX, 0, 0);
        frontGroup.add(rimMesh);

        // Lens embedded cleanly inside rim inner channel
        const lensPts = buildLensContour(L.lensOuterHalfW, L.lensOuterHalfH, sgn, L.rimWall * 0.62, false);
        const lensGeo = makeBeveledExtrude(lensPts, L.lensThick, 0.0012 * S, { axis: 'z', bevelSegments: 1, smoothBevel: true });
        const lensMesh = markNamedPart(makeMesh(`lens_glass_${tag}`, lensGeo, matLens, false));
        lensMesh.position.set(sgn * L.lensCenterX, 0, 0);
        frontGroup.add(lensMesh);

        // Sculpted nose pad wire arm & cushion (back-3/4 detail)
        const padArmPts = [
            [sgn * (L.bridgeHalfW + 0.004 * S), L.lensOuterHalfH * 0.04, -0.004 * S],
            [sgn * (L.bridgeHalfW + 0.001 * S), -L.lensOuterHalfH * 0.14, -0.016 * S],
            [sgn * (L.bridgeHalfW - 0.004 * S), -L.lensOuterHalfH * 0.18, -0.022 * S]
        ];
        frontGroup.add(makeMesh(`nose_pad_arm_${tag}`, makeTaperedTube(padArmPts, L.rPadArm, 8, 6), matHardware));
        const padCushion = makeMesh(`nose_pad_cushion_${tag}`, makeRoundedBox(0.008 * S, 0.022 * S, 0.012 * S, 0.003 * S, 2, 2.5), matEarTip);
        padCushion.position.set(sgn * (L.bridgeHalfW - 0.004 * S), -L.lensOuterHalfH * 0.18, -0.024 * S);
        padCushion.rotation.set(0.18, sgn * 0.35, sgn * -0.15);
        frontGroup.add(padCushion);

        // Outer endpiece lug + chunky 1.8x front rivet + rear hinge knuckle
        const endpiece = markNamedPart(makeMesh(`endpiece_${tag}`, makeRoundedBox(L.endpieceW, L.endpieceH, L.endpieceD, 0.0045 * S, 2, 2.4), matFrame));
        endpiece.position.set(sgn * (L.templeHalfW - L.endpieceW * 0.32), L.hingeY, -0.004 * S);
        frontGroup.add(endpiece);

        const rivet = makeMesh(`front_rivet_${tag}`, makeRoundedBox(0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S, 2, 2.4), matHardware);
        rivet.position.set(sgn * (L.templeHalfW - L.endpieceW * 0.32), L.hingeY, L.endpieceD * 0.44);
        frontGroup.add(rivet);

        const knuckle = makeMesh(`hinge_knuckle_${tag}`, makeLatheProfile(barrelProfile, 12), matHardware);
        knuckle.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        frontGroup.add(knuckle);

        // Optional glacier side shields
        if (hasSideShields) {
            const shieldH = L.lensOuterHalfH * 1.48;
            const shieldD = 0.056 * S;
            const shieldPatch = markNamedPart(makeMesh(
                `side_shield_${tag}`,
                makeCurvedPatch(shieldD, shieldH, 0.006 * S, 0.35, 0.15, { segX: 8, segY: 8, oval: 0.4 }),
                matShield
            ));
            shieldPatch.position.set(sgn * (L.templeHalfW - 0.006 * S), -L.lensOuterHalfH * 0.04, -shieldD * 0.44);
            shieldPatch.rotation.y = sgn * (Math.PI * 0.5);
            frontGroup.add(shieldPatch);

            for (const [cIdx, cy] of [L.lensOuterHalfH * 0.52, -L.lensOuterHalfH * 0.48].entries()) {
                const clip = makeMesh(`shield_clip_${cIdx + 1}_${tag}`, makeRoundedBox(0.012 * S, 0.010 * S, 0.014 * S, 0.0025 * S, 2, 2.3), matHardware);
                clip.position.set(sgn * (L.templeHalfW - 0.007 * S), cy, -0.012 * S);
                frontGroup.add(clip);
            }
        }

        // Articulated foldable temple pivot (Zeroed Rest Pose; +Y folds left arm inward, -Y folds right arm inward)
        const limitsY = sgn > 0 ? [0, 90] : [-90, 0];
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${tag}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.hingeY, L.hingeZ],
            { role: `temple_fold_${tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: limitsY }, defaultOpenRatio: foldAmount }
        ));

        // Stagger fold angles slightly when folded so left & right arms nest behind the lenses cleanly
        const foldRad = sgn > 0 ? foldAmount * 1.46 : -foldAmount * 1.32;
        const templeOffset = makeOffsetGroup(templePivot, `temple_${tag}_fold_offset`, [0, foldRad, 0], [0, 0, 0]);

        const pin = makeMesh(`temple_hinge_pin_${tag}`, makeLatheProfile(pinProfile, 10), matHardware);
        templeOffset.add(pin);

        const collar = makeMesh(`temple_hinge_collar_${tag}`, makeRoundedBox(0.014 * S, 0.018 * S, 0.022 * S, 0.0035 * S, 2, 2.4), matHardware);
        collar.position.set(0, 0, -0.010 * S);
        templeOffset.add(collar);

        // Tapered sculpted temple shaft extending -Z and curving behind the ear
        const armPts = [
            [0, 0, -0.006 * S],
            [0, 0.003 * S, -L.templeStraightLen * 0.45],
            [0, 0.002 * S, -L.templeStraightLen],
            [-sgn * 0.006 * S, -L.templeDropY * 0.42, -L.templeLen * 0.90],
            [-sgn * 0.014 * S, -L.templeDropY, -L.templeLen]
        ];
        const armRadii = [L.rTempleShaft * 1.12, L.rTempleShaft * 0.96, L.rTempleShaft * 0.80, L.rTempleShaft * 0.72, L.rTempleShaft * 0.64];
        const armMesh = markNamedPart(makeMesh(
            `temple_arm_${tag}`,
            makeTaperedTube(armPts, armRadii, 16, 8, { profile: 'rect', aspect: 1.65, normalHint: [0, 1, 0] }),
            matFrame
        ));
        templeOffset.add(armMesh);

        // Soft rubber ear-tip sock overlapping distal temple curve
        const tipPts = [
            [0, 0.002 * S, -L.templeStraightLen * 0.94],
            [-sgn * 0.006 * S, -L.templeDropY * 0.44, -L.templeLen * 0.90],
            [-sgn * 0.015 * S, -L.templeDropY * 1.06, -L.templeLen * 1.02]
        ];
        templeOffset.add(markNamedPart(makeMesh(
            `temple_tip_${tag}`,
            makeTaperedTube(tipPts, [L.rEarTip * 0.92, L.rEarTip * 1.05, L.rEarTip * 0.85], 12, 8, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] }),
            matEarTip
        )));

        // Outer temple decorative badge plaque + UV400 canvas decal + localized night LED pip
        const plaque = makeMesh(`temple_plaque_${tag}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.042 * S, 0.0028 * S, 2, 2.3), matHardware);
        plaque.position.set(sgn * 0.002 * S, 0.002 * S, -L.templeStraightLen * 0.28);
        templeOffset.add(plaque);

        mountSurfaceDecal(`temple_badge_${tag}`, plaque, matBadgeDecal, [0.034 * S, 0.011 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: templeOffset
        });

        const hudPip = makeMesh(`temple_hud_pip_${tag}`, makeRoundedBox(0.006 * S, 0.005 * S, 0.014 * S, 0.0018 * S, 2, 2.3), matAccent, false);
        hudPip.position.set(sgn * 0.007 * S, 0.002 * S, -L.templeStraightLen * 0.56);
        templeOffset.add(hudPip);

        addCollider({
            name: `col_temple_${tag}`, type: 'box', parentNode: templeOffset,
            center: [0, -L.templeDropY * 0.25, -L.templeLen * 0.5],
            halfExtents: [0.012 * S, 0.028 * S, L.templeLen * 0.52], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_front_frame', type: 'box', parentNode: animGroup,
        center: [0, 0, -0.004 * S],
        halfExtents: [L.templeHalfW + 0.008 * S, L.lensOuterHalfH + 0.012 * S, 0.020 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}