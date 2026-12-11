// Asset: crucible_metal_tongs | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Description: Stylized blacksmithing tongs used for lifting crucible melting pots with dual pivoting jaws.

export const meta = {
    id: 'crucible_metal_tongs',
    name: 'Crucible Metal Tongs',
    pack: 'crafting_resource',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tool_blacksmithing'],
    sceneTags: ['tool', 'tongs', 'forge', 'blacksmith', 'crucible', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tongLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.38, max: 0.54, step: 0.04 },
        gripOpenAmount: { type: 'number', group: 'proportion', default: 0.25, min: 0.0, max: 1.0, step: 0.10 },
        hasLeatherWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forge Master Tongs', values: { rarity: 'epic', accentColor: '', tongLength: 0.46, gripOpenAmount: 0.25, hasLeatherWrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Smelter Pliers', values: { rarity: 'rare', accentColor: '', tongLength: 0.38, gripOpenAmount: 0.0, hasLeatherWrap: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Crucible Claw', values: { rarity: 'legendary', accentColor: '', tongLength: 0.54, gripOpenAmount: 0.50, hasLeatherWrap: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Magma Glow Tongs', values: { rarity: 'epic', accentColor: '#FF9E2C', tongLength: 0.48, gripOpenAmount: 0.30, hasLeatherWrap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Iron Grippers', values: { rarity: 'legendary', accentColor: '#FF3B6B', tongLength: 0.44, gripOpenAmount: 0.10, hasLeatherWrap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_anvil', 'smelting_furnace', 'magma_crucible_pot', 'blacksmith_hammer_loot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tongLength = clamp(options.tongLength, 0.38, 0.54, 0.46);
    const gripOpenAmount = clamp(options.gripOpenAmount, 0.0, 1.0, 0.25);
    const hasLeatherWrap = options.hasLeatherWrap !== undefined ? Boolean(options.hasLeatherWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, tongLength, gripOpenAmount, hasLeatherWrap, nightMode, scale: S });

    const PALETTES = {
        rare: { primary: '#4B535E', accent: '#8E99A8', leather: '#9C6B3F', glow: '#00E5FF' },
        epic: { primary: '#2E333B', accent: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
        legendary: { primary: '#1F232B', accent: '#E6B84C', leather: '#7A4A28', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tongLen: tongLength * S,
        hingeY: (tongLength * 0.45) * S,
        hingeR: 0.024 * S,
        hingeThick: 0.035 * S,
        gripLen: (tongLength * 0.40) * S,
        gripR: 0.009 * S,
        clawR: 0.048 * S,
        clawThick: 0.012 * S
    });

    // Materials
    const matIron = makeMat('mat_tongs_iron', 'metal_hardware', { color: pal.primary, roughness: 0.35, metalness: 0.55, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_tongs_brass', 'metal_hardware', { color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_tongs_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGlow = makeMat('mat_tongs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tongs_iron) matByName.mat_tongs_iron.color.set(p.primary);
        if (matByName.mat_tongs_brass) matByName.mat_tongs_brass.color.set(p.accent);
        if (matByName.mat_tongs_leather) matByName.mat_tongs_leather.color.set(p.leather);
        if (matByName.mat_tongs_glow) {
            matByName.mat_tongs_glow.color.set(g);
            setDayEmissive(matByName.mat_tongs_glow, g, 0.35);
            setNightEmissive(matByName.mat_tongs_glow, g, 1.50);
        }
    });

    // 1. Central Hinge Pin (Zero Pivot at [0, L.hingeY, 0] along Z axis hinge)
    const hingePinPivot = markNamedPart(mountPivotAtLocal('hinge_pin_pivot', animGroup, [0, L.hingeY, 0], {
        role: 'hinge_pin', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.hingeThick * 0.65], [L.hingeR * 0.75, -L.hingeThick * 0.65], 
        [L.hingeR, -L.hingeThick * 0.5], [L.hingeR, L.hingeThick * 0.5], 
        [L.hingeR * 1.35, L.hingeThick * 0.60], [0, L.hingeThick * 0.68]
    ], 12));
    const pinMesh = makeMesh('tongs_hinge_screw', pinGeo, matBrass);
    hingePinPivot.add(pinMesh);
    pinGeo.dispose();

    // Small decorative core gem in the center screw
    const gemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hingeThick * 0.65], [L.hingeR * 0.45, L.hingeThick * 0.65],
        [L.hingeR * 0.35, L.hingeThick * 0.74], [0, L.hingeThick * 0.75]
    ], 8));
    const pinGem = makeMesh('tongs_hinge_gem', gemGeo, matGlow, false);
    hingePinPivot.add(pinGem);
    gemGeo.dispose();

    // Rotational angles for the jaws based on gripOpenAmount (Yaw split around hinge Y-axis)
    const jawOpenAngle = 0.06 + (gripOpenAmount * 0.18); // In Radians

    // 2. Left Jaw Arm & Grabber Claw (Rotates +Y)
    const jawLPivot = markNamedPart(mountPivotAtLocal('jaw_l_pivot', hingePinPivot, [0, 0, 0], {
        role: 'grabber_jaw_l', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 25] }
    }));
    const jawLOffset = makeOffsetGroup(jawLPivot, 'jaw_l_offset', { rot: [0, jawOpenAngle, 0], pos: [0, 0, 0] });

    // 3. Right Jaw Arm & Grabber Claw (Rotates -Y)
    const jawRPivot = markNamedPart(mountPivotAtLocal('jaw_r_pivot', hingePinPivot, [0, 0, 0], {
        role: 'grabber_jaw_r', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-25, 0] }
    }));
    const jawROffset = makeOffsetGroup(jawRPivot, 'jaw_r_offset', { rot: [0, -jawOpenAngle, 0], pos: [0, 0, 0] });

    // Geometries for Left and Right Parts
    // Lever handle bar running from bottom up to the hinge
    const makeHandleBarGeo = (isLeft) => {
        const sgn = isLeft ? -1 : 1;
        const pts = [];
        const steps = 8;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const y = -L.hingeY + t * L.hingeY;
            // Flare outwards at bottom handles
            const x = sgn * (0.045 * S + (1.0 - t) * (0.045 * S));
            const r = L.gripR * (1.2 - t * 0.35);
            pts.push([x, y, 0]);
        }
        return makeTaperedTube(pts, L.gripR, 10, 6, { profile: 'round' });
    };

    // Upper structural extension transitioning from hinge pin to jaws
    const makeUpperExtensionGeo = (isLeft) => {
        const sgn = isLeft ? -1 : 1;
        const pts = [];
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const y = t * (L.tongLen - L.hingeY);
            // Dynamic curves inward and then outwards to wrap a pot
            const x = sgn * (0.016 * S + Math.sin(t * Math.PI) * (0.024 * S));
            const r = L.gripR * (1.1 - t * 0.15);
            pts.push([x, y, 0]);
        }
        return makeTaperedTube(pts, L.gripR, 8, 6, { profile: 'round' });
    };

    // Grabber jaw circular hook (2D beveled extrude wrapping ~150 degrees)
    const makeClawClawGeo = (isLeft) => {
        const sgn = isLeft ? -1 : 1;
        const pts2D = [];
        const startRad = Math.PI * 0.5; // Top center fwd
        const endRad = startRad + (sgn * Math.PI * 0.82); // Curving outwards then inwards
        const steps = 14;
        const rIn = L.clawR;
        const rOut = L.clawR + 0.010 * S;
        
        // Inner arc
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const rad = startRad + t * (endRad - startRad);
            pts2D.push([Math.cos(rad) * rIn, Math.sin(rad) * rIn]);
        }
        // Outer arc (reversed)
        for (let i = steps; i >= 0; i--) {
            const t = i / steps;
            const rad = startRad + t * (endRad - startRad);
            // Dynamic width tapering at tip
            const thick = 0.010 * S + (1.0 - t) * (0.005 * S);
            pts2D.push([Math.cos(rad) * (rIn + thick), Math.sin(rad) * (rIn + thick)]);
        }

        // Align claw flat orientation
        return makeBeveledExtrude(pts2D, L.clawThick, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 });
    };

    // Construct Left Jaw Assembly
    const handleGeoL = makeHandleBarGeo(true);
    const handleL = makeMesh('tongs_handle_l', handleGeoL, matIron);
    jawLOffset.add(handleL);
    handleGeoL.dispose();

    const upperGeoL = makeUpperExtensionGeo(true);
    const upperL = makeMesh('tongs_upper_arm_l', upperGeoL, matIron);
    jawLOffset.add(upperL);
    upperGeoL.dispose();

    const clawGeoL = makeClawClawGeo(true);
    const clawL = makeMesh('tongs_claw_l', clawGeoL, matIron);
    // Position claw at the tip of the upper arm
    clawL.position.set(0, L.tongLen - L.hingeY, 0);
    // Rotate claw so it wraps in Z direction
    clawL.rotation.set(0, 0, 0);
    jawLOffset.add(clawL);
    clawGeoL.dispose();

    // Construct Right Jaw Assembly
    const handleGeoR = makeHandleBarGeo(false);
    const handleR = makeMesh('tongs_handle_r', handleGeoR, matIron);
    jawROffset.add(handleR);
    handleGeoR.dispose();

    const upperGeoR = makeUpperExtensionGeo(false);
    const upperR = makeMesh('tongs_upper_arm_r', upperGeoR, matIron);
    jawROffset.add(upperR);
    upperGeoR.dispose();

    const clawGeoR = makeClawClawGeo(false);
    const clawR = makeMesh('tongs_claw_r', clawGeoR, matIron);
    clawR.position.set(0, L.tongLen - L.hingeY, 0);
    clawR.rotation.set(0, 0, 0);
    jawROffset.add(clawR);
    clawGeoR.dispose();

    // 4. Leather Grip Wraps & Rivets on handles
    if (hasLeatherWrap) {
        const wrapHeight = L.gripLen * 0.85;
        const wrapGeoL = makeRoundedBox(L.gripR * 2.8, wrapHeight, L.gripR * 2.8, L.gripR * 0.6, 2, 2.5);
        const wrapL = makeMesh('tongs_grip_leather_l', wrapGeoL, matLeather);
        wrapL.position.set(-0.088 * S, -L.hingeY + wrapHeight * 0.55, 0);
        jawLOffset.add(wrapL);
        wrapGeoL.dispose();

        const wrapGeoR = makeRoundedBox(L.gripR * 2.8, wrapHeight, L.gripR * 2.8, L.gripR * 0.6, 2, 2.5);
        const wrapR = makeMesh('tongs_grip_leather_r', wrapGeoR, matLeather);
        wrapR.position.set(0.088 * S, -L.hingeY + wrapHeight * 0.55, 0);
        jawROffset.add(wrapR);
        wrapGeoR.dispose();
    }

    // Heavy rivets on the lower handles
    const rivetGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.012 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetL = makeMesh('tongs_rivet_l', rivetGeo, matBrass);
    rivetL.position.set(-0.068 * S, -L.hingeY * 0.45, 0);
    jawLOffset.add(rivetL);

    const rivetR = makeMesh('tongs_rivet_r', rivetGeo, matBrass);
    rivetR.position.set(0.068 * S, -L.hingeY * 0.45, 0);
    jawROffset.add(rivetR);
    rivetGeo.dispose();

    // 5. Blacksmith Brass Sigils / Maker Marks on both sides of the Hinge
    const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.hingeR * 0.72, 0], [L.hingeR * 0.72, 0.003 * S], [0, 0.004 * S]
    ], 10));
    
    for (const [ei, isLeft] of [[1, true], [2, false]]) {
        const emb = makeMesh(`tongs_emblem_${ei}`, emblemGeo, matBrass);
        emb.rotation.z = isLeft ? 0 : Math.PI;
        emb.position.set(isLeft ? -L.hingeR * 1.15 : L.hingeR * 1.15, 0.002 * S, 0);
        hingePinPivot.add(emb);
    }
    emblemGeo.dispose();

    // Sockets for holding a Crucible Pot or hanging on wall
    addSocket('grip', animGroup, [0, -L.hingeY * 0.72, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('crucible_grab', animGroup, [0, L.tongLen - L.hingeY, 0], [0, 0, 0], { accepts: ['pickup'] });
    addSocket('top_hang', animGroup, [0, L.tongLen - L.hingeY + L.clawR, 0], [0, 0, 0], { provides: 'prop_small' });

    // Colliders (Capsule covering the long profile)
    addAutoCollider(animGroup, { name: 'col_tongs_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}