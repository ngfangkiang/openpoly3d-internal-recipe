// Asset: kite_diamond_tail | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | RigClass: aquatic_flyer | Pivot: attach-point

export const meta = {
    id: 'kite_diamond_tail',
    name: 'Kite Diamond Tail',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'cosmetic_tail', 'flowing_ribbon'],
    sceneTags: ['wearable', 'cosmetic', 'kite', 'tail', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fiesta_cyan', options: ['fiesta_cyan', 'crimson_festive', 'sakura_gold'] },
        tailLength: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.1 },
        diamondSize: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.18, step: 0.02 },
        ribbonRibs: { type: 'number', group: 'structure', default: 8, min: 5, max: 12, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fiesta Cyan Tail', values: { colorway: 'fiesta_cyan', tailLength: 1.2, diamondSize: 0.12, ribbonRibs: 8, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chibi Festive Short', values: { colorway: 'crimson_festive', tailLength: 0.8, diamondSize: 0.09, ribbonRibs: 5, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Emperor Sakura', values: { colorway: 'sakura_gold', tailLength: 1.6, diamondSize: 0.16, ribbonRibs: 11, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Glow Celebration', values: { colorway: 'fiesta_cyan', tailLength: 1.3, diamondSize: 0.13, ribbonRibs: 8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Crimson Streamer', values: { colorway: 'crimson_festive', tailLength: 1.5, diamondSize: 0.10, ribbonRibs: 10, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['kite_wings_glider', 'festival_lantern_staff', 'carnival_mask', 'chibi_festival_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        evalWearableClearance, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset, makeSkinnedTube
    } = K;

    const colorway = pick(options.colorway, ['fiesta_cyan', 'crimson_festive', 'sakura_gold'], 'fiesta_cyan');
    const tailLength = clamp(options.tailLength, 0.8, 1.6, 1.2);
    const diamondSize = clamp(options.diamondSize, 0.08, 0.18, 0.12);
    const ribbonRibs = clampInt(options.ribbonRibs, 5, 12, 8);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, tailLength, diamondSize, ribbonRibs, nightMode, scale: S });

    const PALETTES = {
        fiesta_cyan: { frame: '#3A414A', ribbon: '#2F6FD6', diamond: '#00E5FF', knot: '#FF9E2C' },
        crimson_festive: { frame: '#5A3A22', ribbon: '#C93B4B', diamond: '#D4A24C', knot: '#EEF5FB' },
        sakura_gold: { frame: '#D4A24C', ribbon: '#FF8A80', diamond: '#FFF6E5', knot: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.fiesta_cyan;

    const clr = evalWearableClearance('backpack', { pauldronsTier: 1, fitClearance: 1.0 });
    const L = strictLayout({
        S,
        hubY: clr.pauldronClearY * S,
        hubZ: Math.max(0.06 * S, clr.hubClearZ * S),
        tailLen: tailLength * S,
        diaSize: diamondSize * S,
        segmentLength: (tailLength * S) / ribbonRibs
    });

    // PBR Materials using standard slots and roughness spread
    const matBase = makeMat('mat_kite_base', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matRibbon = makeMat('mat_kite_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold' });
    const matDiamond = makeMat('mat_kite_diamond', 'primary_surface', { color: pal.diamond, roughness: 0.42, metalness: 0.08 });
    const matKnot = makeMat('mat_kite_knot', 'secondary_trim', { color: pal.knot, roughness: 0.48, metalness: 0.12 });
    const matGlow = makeMat('mat_kite_glow', 'emissive_core', {
        color: pal.diamond, roughness: 0.15, metalness: 0.10,
        emissive: pal.diamond, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: pal.diamond, dayEmissiveIntensity: 0.2, nightEmissive: pal.diamond, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fiesta_cyan;
        if (matByName.mat_kite_base) matByName.mat_kite_base.color.set(p.frame);
        if (matByName.mat_kite_ribbon) matByName.mat_kite_ribbon.color.set(p.ribbon);
        if (matByName.mat_kite_diamond) matByName.mat_kite_diamond.color.set(p.diamond);
        if (matByName.mat_kite_knot) matByName.mat_kite_knot.color.set(p.knot);
        if (matByName.mat_kite_glow) {
            matByName.mat_kite_glow.color.set(p.diamond);
            setDayEmissive(matByName.mat_kite_glow, p.diamond, 0.2);
            setNightEmissive(matByName.mat_kite_glow, p.diamond, 1.5);
        }
    });

    // Zeroed Pivot Hierarchy
    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'accessory_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-15, 15] }
    }));

    // Back Plate (Aesthetic harness mounting structure)
    const plateGeo = makeRoundedBox(0.12 * S, 0.12 * S, 0.04 * S, 0.015 * S, 2, 2.5);
    const backPlate = makeMesh('harness_plate', plateGeo, matBase);
    hubBone.add(backPlate);

    // Decorative Traditional Knot/Tassel Ring
    const knotGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.02 * S, 0.010 * S, 2, 2.2);
    const knotMesh = makeMesh('harness_knot', knotGeo, matKnot);
    knotMesh.position.set(0, -0.05 * S, 0.01 * S);
    hubBone.add(knotMesh);

    // Dynamic Skinned Tail / Ribbon using a spline point flow
    const tailPoints = [];
    const tailRadii = [];
    for (let i = 0; i <= ribbonRibs; i++) {
        const t = i / ribbonRibs;
        // Tail flows downwards (-Y) and gently trails backwards (-Z) in its rest pose
        const yVal = -t * L.tailLen;
        const zVal = -Math.sin(t * Math.PI * 0.5) * 0.08 * S;
        tailPoints.push([0, yVal, zVal]);
        
        // Ribbon tapers slightly towards the end
        const rVal = (0.016 - (0.008 * t)) * S;
        tailRadii.push(rVal);
    }

    // Build the skinned tube for the tail ribbon
    const ribbonRig = makeSkinnedTube('tail_ribbon', tailPoints, tailRadii, matRibbon, {
        boneCount: ribbonRibs,
        bonePrefix: 'tail_bone',
        parent: hubBone,
        pinRoot: true,
        shadow: true,
        profile: 'ribbon',
        aspect: 2.2
    });

    // Register active joints for the tail stream movement
    for (let i = 0; i < ribbonRig.bones.length; i++) {
        const bone = ribbonRig.bones[i];
        registerJoint(bone, {
            role: 'tail_flow',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-12, 12], y: [-15, 15] },
            idleMotion: {
                swayAmpDeg: 6 - (i * 0.2),
                swayHz: 0.8 + (i * 0.05)
            }
        });
    }

    // Attach Decorative Diamond Kite Segments along the tail joints
    // Every alternate bone gets a diamond accent, with the largest/glowing at the tip
    const interval = Math.max(1, Math.floor(ribbonRibs / 3));
    for (let i = interval; i < ribbonRig.bones.length; i += interval) {
        const bone = ribbonRig.bones[i];
        const isTip = (i >= ribbonRig.bones.length - 1);
        const accentScale = isTip ? 1.0 : 0.65;
        const targetMat = isTip ? matGlow : matDiamond;

        const dGeo = makeFaceted(new THREE.OctahedronGeometry(L.diaSize * accentScale, 0));
        const dMesh = makeMesh(`tail_diamond_acc_${i}`, dGeo, targetMat);
        // Position diamond slightly behind the ribbon to prevent mesh intersection
        dMesh.position.set(0, 0, 0.006 * S);
        bone.add(dMesh);
    }

    // Standard Colliders & Socket setup
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    
    addCollider({
        name: 'col_harness_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0, 0],
        halfExtents: [0.08 * S, 0.08 * S, 0.04 * S],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_tail_end',
        type: 'sphere',
        parentNode: ribbonRig.tipBone,
        center: [0, 0, 0],
        radius: L.diaSize * 0.9,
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
            tailLength: Number(L.tailLen.toFixed(4)),
            diamondWidth: Number((L.diaSize * 2).toFixed(4)),
            segmentCount: ribbonRibs
        }
    });
}