// Asset: wire_reading_glasses | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'wire_reading_glasses',
    name: 'Wire Reading Glasses',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y', hairOcclusion: 'none' },
    affordances: ['equippable_face', 'foldable_temples', 'flip_magnifier'],
    sceneTags: ['glasses', 'eyewear', 'wearable', 'scholar', 'face_wear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'silver_scholar', 'obsidian_alchemist'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        lensRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasLoupeAndChain: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Scholar Vintage Brass',
            values: { colorway: 'vintage_brass', fitClearance: 1.0, lensRatio: 1.0, foldAmount: 0.0, hasLoupeAndChain: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Pocket Spectacles',
            values: { colorway: 'silver_scholar', fitClearance: 0.90, lensRatio: 0.85, foldAmount: 0.85, hasLoupeAndChain: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Archivist Loupe',
            values: { colorway: 'vintage_brass', fitClearance: 1.15, lensRatio: 1.20, foldAmount: 0.0, hasLoupeAndChain: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Arcane Script Reader',
            values: { colorway: 'obsidian_alchemist', fitClearance: 1.05, lensRatio: 1.05, foldAmount: 0.20, hasLoupeAndChain: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Wire Frame',
            values: { colorway: 'silver_scholar', fitClearance: 0.95, lensRatio: 1.10, foldAmount: 0.40, hasLoupeAndChain: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['scholar_alchemist_tome', 'brass_magnifying_loupe', 'mage_pointed_hat', 'leather_scroll_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'silver_scholar', 'obsidian_alchemist'], 'vintage_brass');
    const fitClearance = clamp(options.fitClearance, 0.90, 1.15, 1.0);
    const lensRatio = clamp(options.lensRatio, 0.85, 1.20, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasLoupeAndChain = options.hasLoupeAndChain !== undefined ? Boolean(options.hasLoupeAndChain) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, fitClearance, lensRatio, foldAmount, hasLoupeAndChain, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: {
            wire: '#D4A24C', trim: '#9C6B3F', tip: '#5A3A22', pad: '#FFF6E5',
            glass: '#8FD3F4', hud: '#FF9E2C', bead: '#C93B4B'
        },
        silver_scholar: {
            wire: '#B8C4D0', trim: '#525964', tip: '#2E333B', pad: '#EEF5FB',
            glass: '#8FD3F4', hud: '#00E5FF', bead: '#2F6FD6'
        },
        obsidian_alchemist: {
            wire: '#3A414A', trim: '#D4A24C', tip: '#5A3A22', pad: '#E2C285',
            glass: '#8FD3F4', hud: '#FF3B6B', bead: '#3B8C5A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'mage_chibi'
    });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        fitClearance,
        lensRatio,
        foldAmount,
        hasLoupeAndChain,
        templeHalfW: Math.max(0.148 * S, (clr.templeHalfW || 0.155) * S),
        templeLen: Math.max(0.185 * S, (clr.templeLen || 0.195) * S),
        rLensOuter: 0.046 * S * lensRatio,
        rLensInner: 0.038 * S * lensRatio,
        rWire: 0.0048 * S,
        lensCenterX: Math.max(0.060 * S, (clr.templeHalfW || 0.155) * 0.42 * S),
        lensCenterY: -0.006 * S,
        lensCenterZ: 0.012 * S,
        rimDepth: 0.011 * S,
        lensThick: 0.006 * S,
        bridgeSpanX: Math.max(0.032 * S, (clr.templeHalfW || 0.155) * 0.22 * S),
        bridgeArchY: 0.014 * S,
        hingeZ: 0.004 * S,
        rLoupeOuter: 0.030 * S * lensRatio,
        rLoupeInner: 0.023 * S * lensRatio
    });

    const matWire = makeMat('mat_wire_frame', 'metal_hardware', {
        color: pal.wire, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.55
    });
    const matEarTip = makeMat('mat_temple_tip', 'wood_natural', {
        color: pal.tip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matNosePad = makeMat('mat_nose_pad', 'organic_skin', {
        color: pal.pad, roughness: 0.46, metalness: 0.04, microKind: 'rubber'
    });
    const matBead = makeMat('mat_chain_bead', 'cloth_accent', {
        color: pal.bead, roughness: 0.38, metalness: 0.08
    });
    const matLensGlass = makeMat('mat_reading_lens', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matOpticGlow = makeMat('mat_optic_reticle', 'emissive_core', {
        color: pal.hud, roughness: 0.14, metalness: 0.15,
        emissive: pal.hud, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.hud, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalMakerStamp = makeCanvasDecal('decal_temple_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 22, w - 36, h - 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP-1.5X', w * 0.5, h * 0.5, w - 56);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

    const decalLensGlint = makeCanvasDecal('decal_lens_glint', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.hud;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, -0.65, 0.55);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 2.1, 3.0);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx - w * 0.16, cy - h * 0.16, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.12, metalness: 0.10,
        dayEmissive: pal.hud, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.hud, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        if (matByName.mat_wire_frame) matByName.mat_wire_frame.color.set(p.wire);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_temple_tip) matByName.mat_temple_tip.color.set(p.tip);
        if (matByName.mat_nose_pad) matByName.mat_nose_pad.color.set(p.pad);
        if (matByName.mat_chain_bead) matByName.mat_chain_bead.color.set(p.bead);
        if (matByName.mat_reading_lens) matByName.mat_reading_lens.color.set(p.glass);
        if (matByName.mat_optic_reticle) {
            matByName.mat_optic_reticle.color.set(p.hud);
            setDayEmissive(matByName.mat_optic_reticle, p.hud, 0.18);
            setNightEmissive(matByName.mat_optic_reticle, p.hud, 1.35);
        }
    });

    const frontChassis = markNamedPart(makeGroup('front_wire_chassis'));
    animGroup.add(frontChassis);

    // 1. Nose Bridge Saddle & Double Wire Brow Bar (Anchored at Nose-Bridge Origin [0,0,0])
    const bridgeCurvePts = [
        [-L.lensCenterX + L.rLensOuter * 0.78, L.lensCenterY + 0.005 * S, L.lensCenterZ - 0.002 * S],
        [-L.bridgeSpanX * 0.48, L.bridgeArchY * 0.85, L.lensCenterZ + 0.008 * S],
        [0, L.bridgeArchY, L.lensCenterZ + 0.011 * S],
        [L.bridgeSpanX * 0.48, L.bridgeArchY * 0.85, L.lensCenterZ + 0.008 * S],
        [L.lensCenterX - L.rLensOuter * 0.78, L.lensCenterY + 0.005 * S, L.lensCenterZ - 0.002 * S]
    ];
    const bridgeArchMesh = markNamedPart(makeMesh(
        'nose_bridge_arch',
        makeTaperedTube(bridgeCurvePts, [L.rWire * 1.15, L.rWire * 1.35, L.rWire * 1.45, L.rWire * 1.35, L.rWire * 1.15], 14, 8),
        matWire
    ));
    frontChassis.add(bridgeArchMesh);

    const bridgeKeystone = markNamedPart(makeMesh(
        'nose_bridge_keystone',
        makeRoundedBox(0.022 * S, 0.012 * S, 0.015 * S, 0.004 * S, 2, 2.4),
        matTrim
    ));
    bridgeKeystone.position.set(0, L.bridgeArchY, L.lensCenterZ + 0.011 * S);
    frontChassis.add(bridgeKeystone);

    const browBarPts = [
        [-L.lensCenterX * 1.05, L.lensCenterY + L.rLensOuter * 0.88, L.lensCenterZ],
        [0, L.lensCenterY + L.rLensOuter * 0.94, L.lensCenterZ + 0.005 * S],
        [L.lensCenterX * 1.05, L.lensCenterY + L.rLensOuter * 0.88, L.lensCenterZ]
    ];
    const upperBrowBar = markNamedPart(makeMesh(
        'upper_brow_wire_bar',
        makeTaperedTube(browBarPts, [L.rWire * 0.92, L.rWire * 1.08, L.rWire * 0.92], 12, 8),
        matWire
    ));
    frontChassis.add(upperBrowBar);

    // 2. Sculpted Wire Rim Profile (Half-Moon / Round Scholar Reading Rim with Outer Groove)
    const rimOuterPts = [];
    const rimInnerPts = [];
    const rimSegs = 20;
    for (let i = 0; i < rimSegs; i++) {
        const ang = (i / rimSegs) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        // Slightly flattened top brow for classic half-eye reading glasses silhouette
        const topFlatten = sinA > 0 ? 0.84 : 1.02;
        rimOuterPts.push([cosA * L.rLensOuter * 1.12, sinA * L.rLensOuter * topFlatten]);
        rimInnerPts.push([cosA * L.rLensInner * 1.12, sinA * L.rLensInner * topFlatten]);
    }

    const rimGeo = makeBeveledExtrude(rimOuterPts, L.rimDepth, 0.0024 * S, {
        holes: [rimInnerPts],
        bevelSegments: 2,
        smoothBevel: true
    });

    // Convex Reading Lens Lathe Solid (Watertight closed endpoints [0, y0] -> [0, y1])
    const lensHalfT = L.lensThick * 0.5;
    const lensGeo = makeLatheProfile([
        [0, -lensHalfT],
        [L.rLensInner * 0.65, -lensHalfT * 0.92],
        [L.rLensInner * 1.04, -lensHalfT * 0.45],
        [L.rLensInner * 1.06, 0],
        [L.rLensInner * 1.04, lensHalfT * 0.45],
        [L.rLensInner * 0.65, lensHalfT * 0.92],
        [0, lensHalfT]
    ], 20, [1.10, 1.0, 0.92]);
    lensGeo.rotateX(Math.PI * 0.5);

    for (const [idx, sgn] of [1, -1].entries()) {
        const side = idx === 0 ? 'l' : 'r';
        const rimX = sgn * L.lensCenterX;

        const rimMesh = markNamedPart(makeMesh(`wire_rim_${side}`, rimGeo, matWire));
        rimMesh.position.set(rimX, L.lensCenterY, L.lensCenterZ);
        frontChassis.add(rimMesh);

        // Top tortoise/metal accent brow cap on each rim
        const browArcPts = [
            [rimX - sgn * L.rLensOuter * 0.72, L.lensCenterY + L.rLensOuter * 0.56, L.lensCenterZ + 0.002 * S],
            [rimX, L.lensCenterY + L.rLensOuter * 0.84, L.lensCenterZ + 0.003 * S],
            [rimX + sgn * L.rLensOuter * 0.88, L.lensCenterY + L.rLensOuter * 0.42, L.lensCenterZ + 0.001 * S]
        ];
        const browCap = makeMesh(
            `rim_brow_cap_${side}`,
            makeTaperedTube(browArcPts, [L.rWire * 1.25, L.rWire * 1.55, L.rWire * 1.30], 10, 8),
            matTrim
        );
        frontChassis.add(browCap);

        // Reading Glass Lens + Subtle Illuminated Reading Reticle Ring
        const lensMesh = markNamedPart(makeMesh(`reading_lens_${side}`, lensGeo, matLensGlass, false));
        lensMesh.position.set(rimX, L.lensCenterY, L.lensCenterZ);
        frontChassis.add(lensMesh);

        const reticleArcPts = [
            [rimX - sgn * L.rLensInner * 0.58, L.lensCenterY - L.rLensInner * 0.42, L.lensCenterZ + 0.003 * S],
            [rimX, L.lensCenterY - L.rLensInner * 0.64, L.lensCenterZ + 0.004 * S],
            [rimX + sgn * L.rLensInner * 0.58, L.lensCenterY - L.rLensInner * 0.42, L.lensCenterZ + 0.003 * S]
        ];
        const bifocalSegmentBar = makeMesh(
            `bifocal_glow_segment_${side}`,
            makeTaperedTube(reticleArcPts, [0.0022 * S, 0.0028 * S, 0.0022 * S], 8, 6),
            matOpticGlow,
            false
        );
        frontChassis.add(bifocalSegmentBar);

        // Adjustable Gooseneck Wire Arm & Cushion Nose Pad
        const padArmPts = [
            [sgn * (L.lensCenterX - L.rLensOuter * 0.86), L.lensCenterY - 0.004 * S, L.lensCenterZ - 0.002 * S],
            [sgn * (L.bridgeSpanX * 0.54), L.lensCenterY - 0.012 * S, -0.006 * S],
            [sgn * (L.bridgeSpanX * 0.44), L.lensCenterY - 0.018 * S, -0.014 * S]
        ];
        const padWireArm = makeMesh(
            `nose_pad_wire_${side}`,
            makeTaperedTube(padArmPts, [L.rWire * 0.72, L.rWire * 0.65, L.rWire * 0.70], 8, 6),
            matWire
        );
        frontChassis.add(padWireArm);

        const nosePadMesh = markNamedPart(makeMesh(
            `nose_pad_cushion_${side}`,
            makeRoundedBox(0.010 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.5),
            matNosePad
        ));
        nosePadMesh.position.set(sgn * (L.bridgeSpanX * 0.42), L.lensCenterY - 0.019 * S, -0.015 * S);
        nosePadMesh.rotation.set(0.18, sgn * 0.38, -sgn * 0.24);
        frontChassis.add(nosePadMesh);

        // Outer Endpiece Lug & Precision Screw Barrel
        const lugX = sgn * (L.lensCenterX + L.rLensOuter * 1.12);
        const endpieceLug = markNamedPart(makeMesh(
            `endpiece_lug_${side}`,
            makeRoundedBox(0.026 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4),
            matTrim
        ));
        endpieceLug.position.set(lugX + sgn * 0.006 * S, L.lensCenterY + 0.004 * S, L.lensCenterZ - 0.003 * S);
        frontChassis.add(endpieceLug);

        const hingeScrew = makeMesh(
            `hinge_screw_pin_${side}`,
            makeRoundedBox(0.010 * S, 0.020 * S, 0.010 * S, 0.003 * S, 2, 2.4),
            matWire
        );
        hingeScrew.position.set(sgn * L.templeHalfW, L.lensCenterY + 0.004 * S, L.hingeZ);
        frontChassis.add(hingeScrew);

        // 3. Articulated Foldable Temple Arms (`temple_l_pivot` on +X, `temple_r_pivot` on -X)
        // Left (+X) folds inward with +Y [0, 90]; Right (-X) folds inward with -Y [-90, 0]
        const templeLimits = side === 'l' ? { y: [0, 90] } : { y: [-90, 0] };
        const templePivot = markNamedPart(mountPivotAtLocal(
            `temple_${side}_pivot`,
            animGroup,
            [sgn * L.templeHalfW, L.lensCenterY + 0.004 * S, L.hingeZ],
            { role: 'temple_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: templeLimits }
        ));

        const foldYawRad = sgn * foldAmount * (Math.PI * 0.48);
        const templeHost = makeOffsetGroup(templePivot, `temple_${side}_offset`, {
            rot: [0, foldYawRad, 0],
            pos: [0, 0, 0]
        });

        // Front hinge knuckle block on the moving temple arm
        const templeKnuckle = makeMesh(
            `temple_hinge_knuckle_${side}`,
            makeRoundedBox(0.014 * S, 0.015 * S, 0.024 * S, 0.004 * S, 2, 2.4),
            matTrim
        );
        templeKnuckle.position.set(0, 0, -0.008 * S);
        templeHost.add(templeKnuckle);

        if (side === 'l') {
            mountSurfaceDecal('temple_maker_stamp_decal', templeKnuckle, decalMakerStamp, [0.018 * S, 0.009 * S], {
                face: '+x', shape: 'rect', surfaceOffset: 0.0045
            });
        }

        // Slender Wire Temple Shaft extending -Z along ear plane
        const shaftEndZ = -L.templeLen * 0.68;
        const templeWirePts = [
            [0, 0, -0.014 * S],
            [sgn * 0.003 * S, 0.002 * S, shaftEndZ * 0.48],
            [0, 0, shaftEndZ]
        ];
        const templeWireShaft = markNamedPart(makeMesh(
            `temple_wire_shaft_${side}`,
            makeTaperedTube(templeWirePts, [L.rWire * 1.15, L.rWire * 0.98, L.rWire * 0.92], 12, 8),
            matWire
        ));
        templeHost.add(templeWireShaft);

        // Brass Collar Ferrule between wire shaft and curved ear hook
        const templeCollar = makeMesh(
            `temple_ferrule_collar_${side}`,
            makeRoundedBox(0.013 * S, 0.013 * S, 0.016 * S, 0.004 * S, 2, 2.4),
            matTrim
        );
        templeCollar.position.set(0, 0, shaftEndZ);
        templeHost.add(templeCollar);

        // Comfort-Curved Tortoise/Leather Ear Hook Tip
        const earHookPts = [
            [0, 0, shaftEndZ + 0.004 * S],
            [-sgn * 0.003 * S, -0.004 * S, -L.templeLen * 0.84],
            [-sgn * 0.006 * S, -0.024 * S, -L.templeLen * 0.96],
            [-sgn * 0.008 * S, -0.044 * S, -L.templeLen * 1.02]
        ];
        const templeEarTip = markNamedPart(makeMesh(
            `temple_ear_tip_${side}`,
            makeTaperedTube(earHookPts, [L.rWire * 1.55, L.rWire * 1.85, L.rWire * 1.70, L.rWire * 1.25], 12, 8, {
                profile: 'd_trim', aspect: 1.35, normalHint: [1, 0, 0]
            }),
            matEarTip
        ));
        templeHost.add(templeEarTip);

        // Oriented collider per temple arm so folded state shrinks bounds automatically
        addCollider({
            name: `col_temple_${side}`,
            type: 'box',
            parentNode: templePivot,
            center: [0, -0.008 * S, -L.templeLen * 0.50],
            halfExtents: [0.012 * S, 0.022 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    // 4. Structure Knob Feature: Asymmetric Clip-On Jeweler/Scholar Magnifying Loupe (`frame_flip_pivot`) & Beaded Lanyard Chain
    if (L.hasLoupeAndChain) {
        const loupeMountX = -L.lensCenterX - L.rLensOuter * 0.55;
        const loupeMountY = L.lensCenterY + L.rLensOuter * 0.86;
        const loupeMountZ = L.lensCenterZ + 0.008 * S;

        // Stationary Clamp Bracket mounted to the right upper rim (+Z front, -X right eye)
        const loupeClampBracket = markNamedPart(makeMesh(
            'loupe_clamp_bracket',
            makeRoundedBox(0.022 * S, 0.016 * S, 0.020 * S, 0.004 * S, 2, 2.4),
            matTrim
        ));
        loupeClampBracket.position.set(loupeMountX, loupeMountY, loupeMountZ - 0.004 * S);
        frontChassis.add(loupeClampBracket);

        // Flip-Up Magnifier Pivot (`frame_flip_pivot`, axes: ['x'], limitsDeg: { x: [-95, 0] })
        const frameFlipPivot = markNamedPart(mountPivotAtLocal(
            'frame_flip_pivot',
            animGroup,
            [loupeMountX, loupeMountY, loupeMountZ],
            { role: 'loupe_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] } }
        ));

        const flipAngleRad = -foldAmount * (Math.PI * 0.42);
        const loupeHost = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', {
            rot: [flipAngleRad, 0, 0],
            pos: [0, 0, 0]
        });

        const loupeCenterLocal = [0.016 * S, -L.rLensOuter * 0.78, 0.016 * S];
        const loupeSwingArm = makeMesh(
            'loupe_swing_arm',
            makeTaperedTube(
                [[0, 0, 0], [0.008 * S, loupeCenterLocal[1] * 0.45, 0.014 * S], loupeCenterLocal],
                [0.0045 * S, 0.0040 * S, 0.0045 * S],
                8, 6
            ),
            matWire
        );
        loupeHost.add(loupeSwingArm);

        // Stepped Brass Magnifier Barrel (Watertight Lathe)
        const barrelHalfD = 0.012 * S;
        const loupeBarrelGeo = makeLatheProfile([
            [0, -barrelHalfD],
            [L.rLoupeOuter * 0.92, -barrelHalfD],
            [L.rLoupeOuter, -barrelHalfD * 0.4],
            [L.rLoupeOuter * 1.06, barrelHalfD * 0.3],
            [L.rLoupeOuter * 0.90, barrelHalfD],
            [0, barrelHalfD]
        ], 18);
        loupeBarrelGeo.rotateX(Math.PI * 0.5);

        const loupeBarrel = markNamedPart(makeMesh('loupe_magnifier_bezel', loupeBarrelGeo, matTrim));
        loupeBarrel.position.set(loupeCenterLocal[0], loupeCenterLocal[1], loupeCenterLocal[2]);
        loupeHost.add(loupeBarrel);

        // Circular Optic Glint Decal on Front of Loupe Bezel (`clipCircle: true` + `shape: 'circle'`)
        mountSurfaceDecal(
            'loupe_optic_glint_decal',
            loupeBarrel,
            decalLensGlint,
            [L.rLoupeOuter * 1.55, L.rLoupeOuter * 1.55],
            { face: '+z', shape: 'circle', surfaceOffset: 0.0045 }
        );

        // Glowing Arcane Diopter Core Ring on Loupe Side
        const loupeDiopterTab = markNamedPart(makeMesh(
            'loupe_diopter_gem',
            makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)),
            matOpticGlow,
            false
        ));
        loupeDiopterTab.position.set(
            loupeCenterLocal[0] - L.rLoupeOuter * 1.02,
            loupeCenterLocal[1],
            loupeCenterLocal[2]
        );
        loupeHost.add(loupeDiopterTab);

        // Skinned Reading Glasses Chain Loop (`tassel_pivot -> tassel_1..3_bone`) on Left Endpiece (+X)
        const chainStartX = L.templeHalfW + 0.004 * S;
        const chainStartY = L.lensCenterY - 0.002 * S;
        const chainStartZ = L.hingeZ - 0.004 * S;

        const eyeletRing = makeMesh(
            'chain_clasp_eyelet_l',
            makeRoundedBox(0.010 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.4),
            matWire
        );
        eyeletRing.position.set(chainStartX, chainStartY, chainStartZ);
        frontChassis.add(eyeletRing);

        const chainPts = [
            [chainStartX, chainStartY, chainStartZ],
            [chainStartX + 0.008 * S, chainStartY - 0.042 * S, chainStartZ - 0.012 * S],
            [chainStartX + 0.005 * S, chainStartY - 0.088 * S, chainStartZ - 0.022 * S],
            [chainStartX - 0.004 * S, chainStartY - 0.132 * S, chainStartZ - 0.018 * S]
        ];
        const chainRig = makeSkinnedTube(
            'reading_chain_cord',
            chainPts,
            [0.0034 * S, 0.0030 * S, 0.0028 * S, 0.0024 * S],
            matWire,
            { boneCount: 3, bonePrefix: 'chain_cord', parent: animGroup, pinRoot: true, tubularSeg: 12, radialSeg: 6 }
        );

        const charmDrop = markNamedPart(makeMesh(
            'chain_reading_bead_charm',
            makeRoundedBox(0.014 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.5),
            matBead
        ));
        charmDrop.position.set(chainRig.tipLocalPos[0], chainRig.tipLocalPos[1] - 0.008 * S, chainRig.tipLocalPos[2]);
        chainRig.tipBone.add(charmDrop);
    }

    // 5. Mandatory Socket & Primary Frame Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'face_wear',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_glasses_front_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.lensCenterY, L.lensCenterZ],
        halfExtents: [L.templeHalfW + 0.014 * S, L.rLensOuter * 1.15, 0.022 * S],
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
        rigMetrics: {
            templeWidth: Number((L.templeHalfW * 2).toFixed(4)),
            templeLength: Number(L.templeLen.toFixed(4)),
            lensDiameter: Number((L.rLensOuter * 2).toFixed(4))
        }
    });
}