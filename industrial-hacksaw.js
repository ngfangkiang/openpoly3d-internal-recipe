// Asset: industrial_hacksaw | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'industrial_hacksaw',
    name: 'Industrial Hacksaw Metal',
    pack: 'factory_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'industrial_tool', 'cutting_edge'],
    sceneTags: ['tool', 'weapon', 'hacksaw', 'factory', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hacksawLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.38, max: 0.54, step: 0.04 },
        frameThick: { type: 'number', group: 'proportion', default: 0.035, min: 0.028, max: 0.042, step: 0.003 },
        hasTensionerKnob: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Steel Hacksaw', values: { rarity: 'rare', accentColor: '', hacksawLength: 0.46, frameThick: 0.035, hasTensionerKnob: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mini Cutter', values: { rarity: 'rare', accentColor: '', hacksawLength: 0.38, frameThick: 0.028, hasTensionerKnob: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Duty Steel Cutter', values: { rarity: 'legendary', accentColor: '', hacksawLength: 0.54, frameThick: 0.042, hasTensionerKnob: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Beam Hacksaw', values: { rarity: 'epic', accentColor: '#00E5FF', hacksawLength: 0.48, frameThick: 0.035, hasTensionerKnob: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scavenger Hack Tool', values: { rarity: 'epic', accentColor: '#FF9E2C', hacksawLength: 0.44, frameThick: 0.038, hasTensionerKnob: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_duty_hammer', 'pneumatic_drill', 'rivet_gun_chibi', 'tool_storage_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hacksawLength = clamp(options.hacksawLength, 0.38, 0.54, 0.46);
    const frameThick = clamp(options.frameThick, 0.028, 0.042, 0.035);
    const hasTensionerKnob = options.hasTensionerKnob !== undefined ? Boolean(options.hasTensionerKnob) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, hacksawLength, frameThick, hasTensionerKnob, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    // 60-30-10 Palette Config
    const PALETTES = {
        rare: { frame: '#C93B4B', blade: '#DCE4EC', grip: '#3A414A', hardware: '#B8C4D0', glow: '#FF9E2C' },
        epic: { frame: '#2E333B', blade: '#00E5FF', grip: '#525964', hardware: '#D4A24C', glow: '#00E5FF' },
        legendary: { frame: '#D4A24C', blade: '#EEF5FB', grip: '#5A3A22', hardware: '#E2C285', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.14 * S,
        gripR: 0.028 * S,
        sawLength: hacksawLength * S,
        frameHeight: 0.18 * S,
        frameThickX: frameThick * S,
        bladeThickX: 0.008 * S,
        bladeW: 0.032 * S
    });

    // Material setups
    const matFrame = makeMat('mat_hacksaw_frame', 'primary_surface', { color: pal.frame, roughness: 0.35, metalness: 0.45 });
    const matBlade = makeMat('mat_hacksaw_blade', 'metal_hardware', { 
        color: pal.blade, 
        roughness: 0.22, 
        metalness: 0.58,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.5 : 0.0,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    const matGrip = makeMat('mat_hacksaw_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.05, microKind: 'rubber' });
    const matMetal = makeMat('mat_hacksaw_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.56 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hacksaw_frame) matByName.mat_hacksaw_frame.color.set(p.frame);
        if (matByName.mat_hacksaw_blade) {
            matByName.mat_hacksaw_blade.color.set(p.blade);
            setDayEmissive(matByName.mat_hacksaw_blade, g, applied.nightMode ? 0.0 : 0.0);
            setNightEmissive(matByName.mat_hacksaw_blade, g, applied.nightMode ? 1.5 : 0.0);
        }
        if (matByName.mat_hacksaw_grip) matByName.mat_hacksaw_grip.color.set(p.grip);
        if (matByName.mat_hacksaw_hardware) matByName.mat_hacksaw_hardware.color.set(p.hardware);
    });

    // 1. Grip / Handle (Centered strictly at [0,0,0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matMetal }, {
        scale: S, length: L.gripLen, radius: L.gripR, wrapStyle: 'knurled'
    });
    // Align grip vertically
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Heavy-Duty C-Frame (Hacksaw Frame)
    // We construct the heavy arched frame of the hacksaw.
    // Origin starts around the grip top and sweeps forward along +Y and +Z.
    const fW = L.sawLength;
    const fH = L.frameHeight;
    const fT = L.frameThickX;
    
    // 2D outline of a robust arched D/C-Frame
    const framePath = [
        [-0.03 * S, -0.06 * S], // Bottom hilt guard connection
        [-0.04 * S, fH * 0.4 * S],
        [-0.02 * S, fH],        // Top rear corner above grip
        [fW * 0.4, fH * 1.05],  // Top middle arch crest
        [fW, fH * 0.95],        // Top front corner
        [fW, 0.05 * S],         // Front nose drop
        [fW - 0.03 * S, 0.05 * S],
        [fW - 0.03 * S, fH * 0.88], // Inner front nose
        [fW * 0.4, fH * 0.88],      // Inner arch ceiling
        [0.01 * S, fH * 0.78],      // Inner rear corner
        [0.01 * S, -0.04 * S]       // Return near top grip
    ];

    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        framePath, fT, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
    ), 0.15);
    const frameMesh = markNamedPart(makeMesh('hacksaw_frame', frameGeo, matFrame));
    // Offset slightly relative to the grip center
    frameMesh.position.set(0, 0, 0);
    animGroup.add(frameMesh);

    // 3. Serrated Metal Blade (Cutting Edge)
    // Positioned horizontally parallel to the bottom gap of the frame.
    const bladeY = -0.05 * S;
    const bladeZStart = 0.01 * S;
    const bladeZEnd = fW - 0.03 * S;
    const bladeLengthReal = bladeZEnd - bladeZStart;

    // Create realistic jagged saw teeth profile via 2D shape extrusion
    const teethPath = [];
    teethPath.push([0, 0.015 * S]); // Top-back anchor
    teethPath.push([bladeLengthReal, 0.015 * S]); // Top-front anchor
    teethPath.push([bladeLengthReal, -0.015 * S]); // Front bottom edge

    // Generate procedural saw teeth along the bottom edge
    const toothPitch = 0.01 * S; // Width of each tooth
    const toothDepth = 0.006 * S; // Height of each tooth
    const numTeeth = Math.floor(bladeLengthReal / toothPitch);

    for (let i = numTeeth - 1; i >= 0; i--) {
        const xPos = i * toothPitch;
        // Chibi serrated wave
        teethPath.push([xPos + toothPitch * 0.3, -0.015 * S]);
        teethPath.push([xPos, -0.015 * S + toothDepth]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        teethPath, L.bladeThickX, 0.002 * S, { axis: 'x', cornerRadius: 0.001 * S, bevelSegments: 2 }
    ), 0.1);
    const bladeMesh = markNamedPart(makeMesh('hacksaw_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeY, bladeZStart);
    animGroup.add(bladeMesh);

    // 4. Heavy Mounting Hardware and Tensioner
    // Back blade mounting pins & brackets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(fT * 1.2, 0.04 * S, 0.04 * S, 0.008 * S, 2, 2.5));
    
    // Rear mount bracket
    const rearBracket = makeMesh('hacksaw_rear_bracket', bracketGeo, matMetal);
    rearBracket.position.set(0, bladeY, bladeZStart + 0.01 * S);
    animGroup.add(rearBracket);

    // Front mount bracket
    const frontBracket = makeMesh('hacksaw_front_bracket', bracketGeo, matMetal);
    frontBracket.position.set(0, bladeY, bladeZEnd - 0.01 * S);
    animGroup.add(frontBracket);

    // Bolt pins holding the blade
    const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, fT * 1.5, 8);
    pinGeo.rotateZ(Math.PI / 2); // align with X axis
    
    const rearPin = makeMesh('hacksaw_rear_pin', pinGeo, matMetal);
    rearPin.position.set(0, bladeY, bladeZStart + 0.01 * S);
    animGroup.add(rearPin);

    const frontPin = makeMesh('hacksaw_front_pin', pinGeo, matMetal);
    frontPin.position.set(0, bladeY, bladeZEnd - 0.01 * S);
    animGroup.add(frontPin);

    // 5. Wing Nut Tensioner (Knob) on the Front Nose
    if (hasTensionerKnob) {
        // Tensioner rod extending from front nose
        const rodGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.04 * S, 8);
        rodGeo.rotateX(Math.PI / 2); // align with Z axis
        const rod = makeMesh('hacksaw_tension_rod', rodGeo, matMetal);
        rod.position.set(0, bladeY, bladeZEnd + 0.01 * S);
        animGroup.add(rod);

        // Chibi styled wingnut (tension knob)
        const wingnutPivot = markNamedPart(mountPivotAtLocal('tensioner_knob_pivot', animGroup, [0, bladeY, bladeZEnd + 0.03 * S], {
            role: 'rotary_mechanism', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        // Wingnut wing geometry
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.02 * S, 0.005 * S],
            [0, 0.012 * S],
            [0.02 * S, 0.005 * S],
            [0.03 * S, -0.008 * S],
            [0, -0.005 * S],
            [-0.03 * S, -0.008 * S]
        ], 0.01 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
        
        const wingnut = makeMesh('hacksaw_wingnut', wingGeo, matMetal);
        wingnutPivot.add(wingnut);
    }

    // Industrial Decal Brand / Warning Indicator on the main frame body
    const decalMat = makeCanvasDecal('mat_hacksaw_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        
        // Hazard warning yellow/black diagonal stripes
        ctx2d.fillStyle = '#E2C285';
        for (let i = -10; i < 20; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 30, 0);
            ctx2d.lineTo(i * 30 + 15, 0);
            ctx2d.lineTo(i * 30 - 15, h);
            ctx2d.lineTo(i * 30 - 30, h);
            ctx2d.closePath();
            ctx2d.fill();
        }

        // Industrial Bold Label text
        ctx2d.fillStyle = '#1A1D24';
        ctx2d.font = 'bold 36px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RD-METAL-540', w * 0.5, h * 0.5, w * 0.85);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.1 });

    mountSurfaceDecal('hacksaw_frame_decal', frameMesh, decalMat, [0.15 * S, 0.035 * S], { 
        face: '+x', 
        surfaceOffset: 0.01 * S, 
        parent: animGroup 
    });

    // Sockets & Colliders matching standard weapons/tools setup
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeY, bladeZEnd], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_hacksaw_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}