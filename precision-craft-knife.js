// Asset: precision_craft_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi chunky precision hobby craft knife with knurled grip, hex anti-roll bolster, 4-jaw collet chuck, and 3 swappable blade profiles.
// Rig: handheld_showcase (grip-center [0,0,0], blade tip +Y, cutting edge +Z, core_pivot LED worklight, skinned pommel lanyard).

export const meta = {
    id: 'precision_craft_knife',
    name: 'Precision Craft Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'precision_cutting', 'craft_tool'],
    sceneTags: ['weapon', 'tool', 'knife', 'craft_knife', 'scalpel', 'hobby', 'workshop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'studio_amber', options: ['studio_amber', 'cobalt_pro', 'crimson_maker', 'titanium_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.16, min: 0.11, max: 0.22, step: 0.01 },
        bladeStyle: { type: 'select', group: 'structure', default: 'no11_scalpel', options: ['no11_scalpel', 'chisel_edge', 'hook_carver'] },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Amber #11', values: { finish: 'studio_amber', accentColor: '', bladeLength: 0.16, bladeStyle: 'no11_scalpel', hasSafetyGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Detail Scalpel', values: { finish: 'cobalt_pro', accentColor: '', bladeLength: 0.11, bladeStyle: 'no11_scalpel', hasSafetyGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Chisel Carver', values: { finish: 'crimson_maker', accentColor: '', bladeLength: 0.22, bladeStyle: 'chisel_edge', hasSafetyGuard: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night LED Stealth', values: { finish: 'titanium_stealth', accentColor: '#00E5FF', bladeLength: 0.17, bladeStyle: 'no11_scalpel', hasSafetyGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Hook Carver', values: { finish: 'cobalt_pro', accentColor: '#FF9E2C', bladeLength: 0.15, bladeStyle: 'hook_carver', hasSafetyGuard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['self_healing_cutting_mat', 'brass_precision_caliper', 'artisan_chisel_set', 'maker_desk_organizer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['studio_amber', 'cobalt_pro', 'crimson_maker', 'titanium_stealth'], 'studio_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.11, 0.22, 0.16);
    const bladeStyle = pick(options.bladeStyle, ['no11_scalpel', 'chisel_edge', 'hook_carver'], 'no11_scalpel');
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeStyle, hasSafetyGuard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        studio_amber: { body: '#E59A38', chuck: '#D4A24C', grip: '#2D323A', accent: '#C93B4B', glow: '#FF9E2C', lanyard: '#C93B4B' },
        cobalt_pro: { body: '#2F6FD6', chuck: '#B8C4D0', grip: '#262C36', accent: '#FF9E2C', glow: '#00E5FF', lanyard: '#2F6FD6' },
        crimson_maker: { body: '#C93B4B', chuck: '#D4A24C', grip: '#2B282C', accent: '#F2C14E', glow: '#FF6B4A', lanyard: '#5A3A22' },
        titanium_stealth: { body: '#4A525E', chuck: '#8E99A8', grip: '#1F232A', accent: '#00E5FF', glow: '#00E5FF', lanyard: '#3A414A' }
    };
    const pal = PALETTES[finish] || PALETTES.studio_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBarrel: 0.022 * S,
        rGrip: 0.027 * S,
        rCollar: 0.036 * S,
        rChuckNut: 0.031 * S,
        rChuckTip: 0.015 * S,
        rPommel: 0.026 * S,
        barrelBotY: -0.215 * S,
        barrelTopY: 0.112 * S,
        gripBotY: -0.095 * S,
        gripTopY: 0.078 * S,
        collarY: 0.114 * S,
        collarH: 0.026 * S,
        bolsterThickX: 0.056 * S,
        nutBotY: 0.126 * S,
        nutTopY: 0.168 * S,
        coneBotY: 0.164 * S,
        coneTopY: 0.218 * S,
        bladeBaseY: 0.198 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.052 * S,
        bladeThickX: 0.012 * S,
        pommelBotY: -0.248 * S,
        pommelTopY: -0.205 * S
    });

    const matBlade = makeMat('mat_knife_blade', 'metal_hardware', { color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matChuck = makeMat('mat_knife_chuck', 'metal_hardware', { color: pal.chuck, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matBody = makeMat('mat_knife_body', 'primary_surface', { color: pal.body, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72 });
    const matDark = makeMat('mat_knife_dark', 'metal_hardware', { color: '#2C323B', roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matGrip = makeMat('mat_knife_grip', 'secondary_trim', { color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip' });
    const matAccent = makeMat('mat_knife_accent', 'cloth_accent', { color: pal.accent, roughness: 0.46, metalness: 0.14 });
    const matLanyard = makeMat('mat_knife_lanyard', 'cloth_accent', { color: pal.lanyard, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLed = makeMat('mat_knife_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.studio_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_knife_body) matByName.mat_knife_body.color.set(p.body);
        if (matByName.mat_knife_chuck) matByName.mat_knife_chuck.color.set(p.chuck);
        if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
        if (matByName.mat_knife_accent) matByName.mat_knife_accent.color.set(p.accent);
        if (matByName.mat_knife_lanyard) matByName.mat_knife_lanyard.color.set(p.lanyard);
        if (matByName.mat_knife_led) {
            matByName.mat_knife_led.color.set(g);
            setDayEmissive(matByName.mat_knife_led, g, 0.28);
            setNightEmissive(matByName.mat_knife_led, g, 1.55);
        }
    });

    // Layer 1: Sculpted anodized handle barrel + ergonomic knurled comfort grip
    const barrelGeo = makeLatheProfile([
        [0, L.barrelBotY],
        [L.rBarrel * 0.84, L.barrelBotY],
        [L.rBarrel * 0.96, L.barrelBotY + 0.022 * S],
        [L.rBarrel * 1.04, -0.145 * S],
        [L.rBarrel * 1.08, -0.095 * S],
        [L.rBarrel * 1.02, 0.078 * S],
        [L.rBarrel * 1.12, 0.098 * S],
        [L.rBarrel * 1.04, L.barrelTopY],
        [0, L.barrelTopY]
    ], 20, null, 38);
    const barrelMesh = markNamedPart(makeMesh('knife_barrel_core', barrelGeo, matBody));
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, L.gripBotY],
        [L.rGrip * 0.88, L.gripBotY],
        [L.rGrip * 0.98, L.gripBotY + 0.016 * S],
        [L.rGrip * 1.06, -0.015 * S],
        [L.rGrip * 1.02, 0.042 * S],
        [L.rGrip * 0.94, L.gripTopY - 0.010 * S],
        [L.rGrip * 0.86, L.gripTopY],
        [0, L.gripTopY]
    ], 20, null, 35);
    const gripMesh = markNamedPart(makeMesh('knife_grip_sleeve', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y, t) => L.rGrip * (0.97 + 0.08 * Math.sin(t * Math.PI)), L.gripBotY + 0.018 * S, L.gripTopY - 0.016 * S, {
        turns: 4.5, samples: 56, thickness: 0.0045 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('knife_grip_wrap', wrapGeo, matDark));
    wrapGeo.dispose();

    const gripRingGeo = new THREE.TorusGeometry(L.rGrip * 0.99, 0.0042 * S, 8, 20);
    for (const [idx, ry] of [L.gripBotY + 0.008 * S, L.gripTopY - 0.008 * S].entries()) {
        const ring = makeMesh(`knife_grip_trim_${idx}`, gripRingGeo, matAccent);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
    }
    gripRingGeo.dispose();

    // Machined side flats on lower barrel for millimeter scale decal
    const flatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.095 * S, 0.022 * S, 0.004 * S, 2, 2.4));
    let flatMeshL = null;
    for (const sx of [-1, 1]) {
        const flat = makeMesh(`knife_barrel_flat_${sx > 0 ? 'l' : 'r'}`, flatGeo, matBody);
        flat.position.set(sx * (L.rBarrel * 0.88), -0.152 * S, 0);
        animGroup.add(flat);
        if (sx > 0) flatMeshL = flat;
    }
    flatGeo.dispose();

    const rulerMat = makeCanvasDecal('mat_knife_ruler_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        for (let i = 0; i <= 10; i++) {
            const y = 26 + i * ((h - 52) / 10);
            const tickW = i % 5 === 0 ? 46 : 26;
            ctx2d.beginPath();
            ctx2d.moveTo(14, y);
            ctx2d.lineTo(14 + tickW, y);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#F2C14E';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP-11', w * 0.64, h * 0.48, w * 0.56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('MM', w * 0.64, h * 0.68, w * 0.45);
    }, { width: 128, height: 256, roughness: 0.30, metalness: 0.20 });
    if (flatMeshL) {
        mountSurfaceDecal('knife_ruler_decal', flatMeshL, rulerMat, [0.017 * S, 0.078 * S], { face: '+x', surfaceOffset: 0.004 * S, parent: animGroup });
    }

    // Layer 2: Hex anti-roll collar, optional safety finger bolster & pocket clip, LED worklight core
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rCollar, Math.sin(a) * L.rCollar]);
    }
    const hexCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.collarH, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    const hexCollar = markNamedPart(makeMesh('knife_hex_collar', hexCollarGeo, matDark));
    hexCollar.position.set(0, L.collarY, 0);
    animGroup.add(hexCollar);
    hexCollarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + L.collarH * 0.42, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledRingGeo = new THREE.TorusGeometry(L.rChuckNut * 0.98, 0.0042 * S, 8, 24);
    const ledRing = makeMesh('knife_worklight_ring', ledRingGeo, matLed, false);
    ledRing.rotation.x = Math.PI * 0.5;
    corePivot.add(ledRing);
    ledRingGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const statusGem = makeMesh('knife_status_gem', gemGeo, matLed, false);
    statusGem.position.set(0, -0.008 * S, L.rCollar * 0.94);
    corePivot.add(statusGem);
    gemGeo.dispose();

    if (hasSafetyGuard) {
        const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.044 * S, -0.014 * S],
            [0.056 * S, -0.018 * S],
            [0.068 * S, 0.004 * S],
            [0.048 * S, 0.022 * S],
            [0.018 * S, 0.018 * S],
            [-0.024 * S, 0.024 * S],
            [-0.050 * S, 0.010 * S]
        ], L.bolsterThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const bolsterMesh = markNamedPart(makeMesh('knife_finger_bolster', bolsterGeo, matChuck));
        bolsterMesh.position.set(0, L.collarY - 0.004 * S, 0);
        animGroup.add(bolsterMesh);
        bolsterGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0058 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`knife_bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
                riv.position.set(sx * (L.bolsterThickX * 0.50), L.collarY - 0.002 * S, sz * 0.028 * S);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        // Asymmetric spring-steel pocket clip on -Z rear spine
        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.rBarrel * 0.72, -0.068 * S],
            [-L.rBarrel * 1.48, -0.058 * S],
            [-L.rBarrel * 1.56, 0.064 * S],
            [-L.rBarrel * 0.80, 0.072 * S],
            [-L.rBarrel * 0.74, 0.052 * S],
            [-L.rBarrel * 1.28, 0.046 * S],
            [-L.rBarrel * 1.24, -0.044 * S],
            [-L.rBarrel * 0.72, -0.050 * S]
        ], 0.015 * S, 0.0028 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
        const clipMesh = markNamedPart(makeMesh('knife_pocket_clip', clipGeo, matDark));
        clipMesh.position.set(0, -0.142 * S, 0);
        animGroup.add(clipMesh);
        clipGeo.dispose();

        const clipScrewGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        for (const [idx, sy] of [-0.088 * S, -0.192 * S].entries()) {
            const screw = makeMesh(`knife_clip_screw_${idx}`, clipScrewGeo, matChuck);
            screw.position.set(0, sy, -L.rBarrel * 1.44);
            animGroup.add(screw);
        }
        clipScrewGeo.dispose();
    }

    // Layer 3: 4-Jaw slotted precision collet chuck
    const nutGeo = makeLatheProfile([
        [0, L.nutBotY],
        [L.rChuckNut * 0.92, L.nutBotY],
        [L.rChuckNut * 1.04, L.nutBotY + 0.008 * S],
        [L.rChuckNut * 1.04, L.nutTopY - 0.008 * S],
        [L.rChuckNut * 0.86, L.nutTopY],
        [0, L.nutTopY]
    ], 20, null, 34);
    const chuckNut = markNamedPart(makeMesh('knife_chuck_nut', nutGeo, matChuck));
    animGroup.add(chuckNut);
    nutGeo.dispose();

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.032 * S, 0.008 * S, 0.0025 * S, 2, 2.4));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const flute = makeMesh(`knife_chuck_flute_${i}`, fluteGeo, matDark);
        flute.position.set(Math.cos(ang) * (L.rChuckNut * 0.96), (L.nutBotY + L.nutTopY) * 0.5, Math.sin(ang) * (L.rChuckNut * 0.96));
        flute.rotation.y = -ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const coneGeo = makeLatheProfile([
        [0, L.coneBotY],
        [L.rChuckNut * 0.84, L.coneBotY],
        [L.rChuckNut * 0.68, L.coneBotY + 0.022 * S],
        [L.rChuckTip * 1.08, L.coneTopY - 0.006 * S],
        [L.rChuckTip * 0.92, L.coneTopY],
        [0, L.coneTopY]
    ], 20, null, 36);
    const chuckCone = markNamedPart(makeMesh('knife_chuck_cone', coneGeo, matChuck));
    animGroup.add(chuckCone);
    coneGeo.dispose();

    const clampCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.9, 0.036 * S, L.bladeWBase * 0.72, 0.004 * S, 2, 2.4));
    const clampCore = makeMesh('knife_chuck_core', clampCoreGeo, matDark);
    clampCore.position.set(0, L.coneTopY - 0.012 * S, 0);
    animGroup.add(clampCore);
    clampCoreGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.034 * S, 0.024 * S, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const jaw = makeMesh(`knife_chuck_jaw_${sx > 0 ? 'l' : 'r'}`, jawGeo, matChuck);
        jaw.position.set(sx * (L.bladeThickX * 0.5 + 0.004 * S), L.coneTopY - 0.004 * S, 0);
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    // Layer 4: Precision surgical steel blade (3 selectable profiles, cutting edge +Z, tip +Y)
    let bladePts;
    let bladeStampLabel = '#11';
    if (bladeStyle === 'chisel_edge') {
        bladeStampLabel = '#17';
        bladePts = [
            [-0.016 * S, 0],
            [0.018 * S, 0],
            [0.024 * S, L.bladeLen * 0.32],
            [0.034 * S, L.bladeLen * 0.90],
            [0.026 * S, L.bladeLen],
            [-0.026 * S, L.bladeLen * 0.96],
            [-0.022 * S, L.bladeLen * 0.28]
        ];
    } else if (bladeStyle === 'hook_carver') {
        bladeStampLabel = '#22';
        bladePts = [
            [-0.016 * S, 0],
            [0.022 * S, 0],
            [0.034 * S, L.bladeLen * 0.22],
            [0.020 * S, L.bladeLen * 0.56],
            [0.036 * S, L.bladeLen * 0.88],
            [0.012 * S, L.bladeLen],
            [-0.022 * S, L.bladeLen * 0.72],
            [-0.020 * S, L.bladeLen * 0.30]
        ];
    } else {
        bladeStampLabel = '#11';
        bladePts = [
            [-0.018 * S, 0],
            [0.028 * S, 0],
            [0.032 * S, L.bladeLen * 0.14],
            [0.016 * S, L.bladeLen * 0.52],
            [-0.010 * S, L.bladeLen],
            [-0.018 * S, L.bladeLen * 0.92],
            [-0.018 * S, L.bladeLen * 0.20]
        ];
    }
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0042 * S, {
        axis: 'x', cornerRadius: 0.0032 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('knife_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.38, L.bladeLen * 0.34, 0.009 * S, 0.0025 * S, 2, 2.4));
    const spineRib = makeMesh('knife_blade_spine_rib', spineRibGeo, matDark);
    spineRib.position.set(0, L.bladeBaseY + L.bladeLen * 0.20, -0.014 * S);
    animGroup.add(spineRib);
    spineRibGeo.dispose();

    const stampMat = makeCanvasDecal('mat_knife_blade_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#2C323B';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(bladeStampLabel, w * 0.5, h * 0.62, w * 0.78);
    }, { width: 128, height: 128, roughness: 0.24, metalness: 0.45 });
    mountSurfaceDecal('knife_blade_stamp', bladeMesh, stampMat, [0.022 * S, 0.022 * S], {
        face: '+x', offsetUV: [0.004 * S, -L.bladeLen * 0.12], surfaceOffset: 0.0042 * S, parent: animGroup
    });

    // Layer 5: Rear knurled pommel cap, lanyard eyelet, and short skinned studio pull-tab
    const pommelGeo = makeLatheProfile([
        [0, L.pommelBotY],
        [L.rPommel * 0.62, L.pommelBotY],
        [L.rPommel * 0.96, L.pommelBotY + 0.010 * S],
        [L.rPommel * 1.02, L.pommelTopY - 0.010 * S],
        [L.rBarrel * 0.92, L.pommelTopY],
        [0, L.pommelTopY]
    ], 20, null, 36);
    const pommelCap = markNamedPart(makeMesh('knife_pommel_cap', pommelGeo, matDark));
    animGroup.add(pommelCap);
    pommelGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(L.rPommel * 0.96, 0.0045 * S, 8, 20);
    const pommelRing = makeMesh('knife_pommel_ring', pommelRingGeo, matChuck);
    pommelRing.rotation.x = Math.PI * 0.5;
    pommelRing.position.set(0, L.pommelTopY - 0.008 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, 16);
    const pommelLoop = makeMesh('knife_pommel_loop', loopGeo, matChuck);
    pommelLoop.position.set(0, L.pommelBotY - 0.008 * S, 0);
    animGroup.add(pommelLoop);
    loopGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBotY - 0.014 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('knife_lanyard_tab', [
        [0, 0, 0],
        [0.005 * S, -0.048 * S, -0.006 * S],
        [0.009 * S, -0.098 * S, -0.010 * S]
    ], [0.010 * S, 0.013 * S, 0.007 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_craft_knife_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}