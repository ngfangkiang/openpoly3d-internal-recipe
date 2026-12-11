// Asset: vinyl_rollerblades | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Description: Stylized, chunky, vinyl-chibi inline rollerblades with glowing neon wheels and strap clasps.

export const meta = {
    id: 'vinyl_rollerblades',
    name: 'Vinyl Rollerblades',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wearable', 'rotary_wheels'],
    sceneTags: ['equipment', 'wearable', 'boots', 'skates', 'chibi', 'vinyl'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_pink', options: ['neon_pink', 'cyber_lime', 'retro_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bootHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        wheelCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasHeelBrake: { type: 'boolean', group: 'structure', default: true },
        glowIntensity: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 2.0, step: 0.2 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Pink', values: { colorway: 'neon_pink', accentColor: '', bootHeight: 0.36, wheelCount: 4, hasHeelBrake: true, glowIntensity: 1.0, scale: 1.0 } },
        compact_min: { label: 'Agile 3-Wheel', values: { colorway: 'cyber_lime', accentColor: '', bootHeight: 0.30, wheelCount: 3, hasHeelBrake: false, glowIntensity: 0.5, scale: 0.9 } },
        grand_max: { label: 'Extreme Pro 5-Wheel', values: { colorway: 'retro_orange', accentColor: '', bootHeight: 0.44, wheelCount: 5, hasHeelBrake: true, glowIntensity: 1.8, scale: 1.1 } },
        night_or_state: { label: 'Midnight Rider', values: { colorway: 'neon_pink', accentColor: '#00E5FF', bootHeight: 0.38, wheelCount: 4, hasHeelBrake: true, glowIntensity: 2.0, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Cruiser', values: { colorway: 'retro_orange', accentColor: '#FF3B6B', bootHeight: 0.36, wheelCount: 4, hasHeelBrake: false, glowIntensity: 1.2, scale: 1.0 } }
    },
    relatedAssets: ['vinyl_skate_helmet', 'glowing_cyber_goggles', 'retro_arcade_backpack', 'chibi_street_skater'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_pink', 'cyber_lime', 'retro_orange'], 'neon_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bootHeight = clamp(options.bootHeight, 0.30, 0.44, 0.36);
    const wheelCount = clamp(options.wheelCount, 3, 5, 4);
    const hasHeelBrake = options.hasHeelBrake !== undefined ? Boolean(options.hasHeelBrake) : true;
    const glowIntensity = clamp(options.glowIntensity, 0.0, 2.0, 1.0);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bootHeight, wheelCount, hasHeelBrake, glowIntensity, scale: S });

    // 60-30-10 Palette Config
    const PALETTES = {
        neon_pink: { shell: '#FF3B6B', cuff: '#2E333B', frame: '#FF8A80', wheels: '#00E5FF', hardware: '#B8C4D0' },
        cyber_lime: { shell: '#56A846', cuff: '#1E2229', frame: '#FFF6E5', wheels: '#FFBE0B', hardware: '#3A414A' },
        retro_orange: { shell: '#FF9E2C', cuff: '#2E333B', frame: '#C93B4B', wheels: '#EEF5FB', hardware: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_pink;
    const coreGlowHex = resolveHex(accentColor, pal.wheels);

    const L = strictLayout({
        S,
        bootW: 0.16 * S,
        bootL: 0.32 * S,
        bootH: bootHeight * S,
        rWheel: 0.045 * S,
        wheelThickness: 0.024 * S,
        frameHeight: 0.08 * S,
        frameThickness: 0.042 * S,
        strapWidth: 0.028 * S
    });

    // PBR Roughness Ladder (Spread >= 0.22)
    const matShell = makeMat('mat_boot_shell', 'primary_surface', { color: pal.shell, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin' });
    const matCuff = makeMat('mat_boot_cuff', 'secondary_trim', { color: pal.cuff, roughness: 0.74, metalness: 0.02, microKind: 'rubber' });
    const matFrame = makeMat('mat_skate_frame', 'secondary_trim', { color: pal.frame, roughness: 0.32, metalness: 0.45, surfaceFinish: 'satin' });
    const matHardware = makeMat('mat_skate_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrake = makeMat('mat_heel_brake', 'secondary_trim', { color: '#1A1D24', roughness: 0.88, metalness: 0.01, microKind: 'rubber' });
    const matGlowWheel = makeMat('mat_skate_wheels', 'emissive_core', {
        color: coreGlowHex, roughness: 0.15, metalness: 0.12,
        emissive: coreGlowHex, emissiveIntensity: glowIntensity * 1.5,
        dayEmissive: coreGlowHex, dayEmissiveIntensity: glowIntensity * 0.4,
        nightEmissive: coreGlowHex, nightEmissiveIntensity: glowIntensity * 1.8,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_pink;
        const gw = rHex(applied.accentColor, p.wheels);
        if (matByName.mat_boot_shell) matByName.mat_boot_shell.color.set(p.shell);
        if (matByName.mat_boot_cuff) matByName.mat_boot_cuff.color.set(p.cuff);
        if (matByName.mat_skate_frame) matByName.mat_skate_frame.color.set(p.frame);
        if (matByName.mat_skate_hardware) matByName.mat_skate_hardware.color.set(p.hardware);
        if (matByName.mat_skate_wheels) {
            matByName.mat_skate_wheels.color.set(gw);
            setDayEmissive(matByName.mat_skate_wheels, gw, applied.glowIntensity * 0.4);
            setNightEmissive(matByName.mat_skate_wheels, gw, applied.glowIntensity * 1.8);
        }
    });

    // Parent group anchored at the biped's ankle attachment point
    const skateHost = markNamedPart(mountPivotAtLocal('attach_root', animGroup, [0, 0, 0], {
        role: 'rollerblade_anchor', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 15], y: [-10, 10], z: [-15, 15] }
    }));

    // --- 1. Boot Cuff (Top Ankle Collar) ---
    const cuffY = L.bootH - 0.08 * S;
    const cuffGeo = makeRoundedBox(L.bootW * 0.96, 0.14 * S, L.bootW * 1.1, 0.02 * S, { smoothness: 2.15 });
    const cuffMesh = makeMesh('skate_cuff', cuffGeo, matCuff);
    cuffMesh.position.set(0, cuffY, -0.02 * S);
    skateHost.add(cuffMesh);
    cuffGeo.dispose();

    // --- 2. Lower Boot Shell ---
    const shellY = L.bootH * 0.38;
    const shellGeo = makeRoundedBox(L.bootW, L.bootH * 0.52, L.bootL * 0.82, 0.024 * S, { smoothness: 2.3 });
    const shellMesh = makeMesh('skate_shell', shellGeo, matShell);
    shellMesh.position.set(0, shellY, 0.02 * S);
    skateHost.add(shellMesh);
    shellGeo.dispose();

    // --- 3. Toe Cap Protection ---
    const toeGeo = makeRoundedBox(L.bootW * 0.94, 0.08 * S, L.bootW * 1.0, 0.016 * S, { smoothness: 2.4 });
    const toeMesh = makeMesh('skate_toe_cap', toeGeo, matCuff);
    toeMesh.position.set(0, L.rWheel * 1.5, L.bootL * 0.38);
    skateHost.add(toeMesh);
    toeGeo.dispose();

    // --- 4. Micro Strap Buckles (Upper Ankle and Midfoot) ---
    const strapGeo = makeRoundedBox(L.bootW * 1.04, L.strapWidth, L.bootW * 1.15, 0.008 * S, { smoothness: 2.15 });
    const upperStrap = makeMesh('ankle_strap', strapGeo, matCuff);
    upperStrap.position.set(0, cuffY + 0.02 * S, -0.01 * S);
    const midStrap = makeMesh('midfoot_strap', strapGeo, matCuff);
    midStrap.position.set(0, shellY + 0.06 * S, 0.04 * S);
    midStrap.rotation.x = Math.PI * 0.15;
    skateHost.add(upperStrap, midStrap);
    strapGeo.dispose();

    // Buckle Latches (Chunky hardware detail)
    const latchGeo = makeRoundedBox(0.018 * S, 0.03 * S, 0.042 * S, 0.004 * S, { smoothness: 2.15 });
    const upperLatch = makeMesh('ankle_latch_l', latchGeo, matHardware);
    upperLatch.position.set(L.bootW * 0.52, cuffY + 0.02 * S, -0.01 * S);
    const midLatch = makeMesh('midfoot_latch_l', latchGeo, matHardware);
    midLatch.position.set(L.bootW * 0.52, shellY + 0.06 * S, 0.04 * S);
    midLatch.rotation.x = Math.PI * 0.15;
    skateHost.add(upperLatch, midLatch);
    latchGeo.dispose();

    // --- 5. Skate Frame (Under Boot) ---
    const frameY = L.rWheel * 1.6;
    const frameGeo = makeRecessedPanel(L.frameThickness, L.frameHeight, L.bootL * 0.92, 0.012 * S, 0.01 * S, 0.006 * S, { face: '+x' });
    const frameMesh = makeMesh('skate_frame', frameGeo, matFrame);
    frameMesh.position.set(0, frameY, 0);
    skateHost.add(frameMesh);
    frameGeo.dispose();

    // --- 6. Rotary Wheel Axles ---
    const startZ = -L.bootL * 0.38;
    const endZ = L.bootL * 0.38;
    const totalW = wheelCount;
    const zStep = (endZ - startZ) / (totalW - 1);

    const axleGeo = makeLatheProfile([[0.006 * S, 0], [0.006 * S, L.wheelThickness * 1.2], [0.012 * S, L.wheelThickness * 1.2], [0.012 * S, 0]], 8);
    axleGeo.rotateZ(Math.PI * 0.5);

    // Dynamic Wheel Profile generator (watertight lathe solid)
    const wheelProfileGeo = makeLatheProfile([
        [0, -L.wheelThickness * 0.5],
        [L.rWheel * 0.45, -L.wheelThickness * 0.5],
        [L.rWheel, -L.wheelThickness * 0.2],
        [L.rWheel, L.wheelThickness * 0.2],
        [L.rWheel * 0.45, L.wheelThickness * 0.5],
        [0, L.wheelThickness * 0.5]
    ], 14);
    wheelProfileGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < totalW; i++) {
        const curZ = startZ + i * zStep;
        
        // Pivot rotation around axle
        const wheelPivot = mountPivotAtLocal(`wheel_${i}_pivot`, skateHost, [0, L.rWheel, curZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });

        // Wheel Mesh
        const wheelMesh = makeMesh(`wheel_${i}`, wheelProfileGeo, matGlowWheel, true);
        wheelPivot.add(wheelMesh);

        // Metal Bolt Center Axle (Static decoration directly on frame)
        const bolt = makeMesh(`wheel_axle_${i}`, axleGeo, matHardware);
        bolt.position.set(-L.wheelThickness * 0.6, L.rWheel, curZ);
        skateHost.add(bolt);
    }
    wheelProfileGeo.dispose();
    axleGeo.dispose();

    // --- 7. Heel Brake Pad (Back of Frame) ---
    if (hasHeelBrake) {
        const brakeArmGeo = makeTaperedTube([
            [0, frameY + 0.02 * S, startZ],
            [0, L.rWheel * 1.2, startZ - 0.06 * S]
        ], [0.02 * S, 0.016 * S], 6, 8, { profile: 'rect' });
        const brakeArm = makeMesh('brake_arm', brakeArmGeo, matFrame);

        const padGeo = makeRoundedBox(0.04 * S, 0.04 * S, 0.042 * S, 0.008 * S, { smoothness: 2.2 });
        const pad = makeMesh('brake_pad', padGeo, matBrake);
        pad.position.set(0, L.rWheel * 1.2, startZ - 0.06 * S);

        skateHost.add(brakeArm, pad);
        brakeArmGeo.dispose();
        padGeo.dispose();
    }

    // Attach OBB Collider for equipment bounds
    addAutoCollider(skateHost, { name: 'col_rollerblades_body', type: 'box', parentNode: skateHost, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            bootHeight: Number(L.bootH.toFixed(4)),
            wheelDiameter: Number((L.rWheel * 2).toFixed(4)),
            frameLength: Number((L.bootL * 0.92).toFixed(4))
        }
    });
}