// Asset: ui_unlock_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted 3D unlocked padlock icon with articulated open shackle, glowing keyhole core, rear spec plate, and optional pedestal + orbital halo.

export const meta = {
    id: 'ui_unlock_icon',
    name: '3D Unlock Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'security_status'],
    sceneTags: ['ui', 'icon', 'unlock', 'padlock', 'security', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_unlock', options: ['emerald_unlock', 'saas_cobalt', 'royal_gold', 'obsidian_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Unlock Hero', values: { colorway: 'emerald_unlock', accentColor: '', extrudeDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standalone Slim Lock', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Unlock', values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Cyber Unlock', values: { colorway: 'obsidian_neon', accentColor: '#00E5FF', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Gilded Pedestal', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', extrudeDepth: 0.26, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_lock_icon', 'ui_shield_check_icon', 'ui_key_card_icon', 'ui_fingerprint_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_unlock', 'saas_cobalt', 'royal_gold', 'obsidian_neon'], 'emerald_unlock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.30, 0.24);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        emerald_unlock: { body: '#3B8C5A', metal: '#DCE4EC', trim: '#252B33', glow: '#38F29A' },
        saas_cobalt: { body: '#2F6FD6', metal: '#DCE4EC', trim: '#232832', glow: '#00E5FF' },
        royal_gold: { body: '#D4A24C', metal: '#F2E8DC', trim: '#2B2420', glow: '#FF9E2C' },
        obsidian_neon: { body: '#2E3440', metal: '#B8C4D0', trim: '#191D24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_unlock;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.15 * S : 0;
    const stemH = hasPedestal ? 0.16 * S : 0.03 * S;
    const bodyW = 0.66 * S;
    const bodyH = 0.56 * S;
    const bodyD = extrudeDepth * S;
    const bodyCenterY = plinthH + stemH + bodyH * 0.5;
    const bodyTopY = bodyCenterY + bodyH * 0.5;
    const shackleSpan = 0.36 * S;
    const shackleArchH = 0.32 * S;
    const shackleLift = 0.075 * S;
    const rShackle = 0.046 * S;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY,
        bodyTopY,
        shackleSpan,
        shackleArchH,
        shackleLift,
        rShackle,
        shackleTopY: bodyTopY + shackleLift + shackleArchH + rShackle,
        rCollar: 0.072 * S,
        rBezel: 0.115 * S,
        rOrbit: 0.54 * S,
        rNode: 0.032 * S
    });

    const matBody = makeMat('mat_unlock_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_unlock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_unlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_unlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_unlock;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_unlock_body) matByName.mat_unlock_body.color.set(p.body);
        if (matByName.mat_unlock_metal) matByName.mat_unlock_metal.color.set(p.metal);
        if (matByName.mat_unlock_trim) matByName.mat_unlock_trim.color.set(p.trim);
        if (matByName.mat_unlock_glow) {
            matByName.mat_unlock_glow.color.set(g);
            setDayEmissive(matByName.mat_unlock_glow, g, 0.40);
            setNightEmissive(matByName.mat_unlock_glow, g, 1.55);
        }
    });

    // 1. Optional Showcase Pedestal or Standalone Base Feet
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, 2.6), matTrim));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_unlock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(60, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('UNLOCKED', 106, h * 0.52, w - 130);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('showcase_stem', makeRoundedBox(0.15 * S, L.stemH + 0.04 * S, 0.14 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matBody);
        collarBot.position.set(0, L.plinthH + 0.015 * S, 0);
        const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matBody);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.008 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();
    } else {
        const baseFootGeo = makeRoundedBox(0.16 * S, 0.042 * S, L.bodyD * 0.72, 0.014 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const foot = makeMesh(`unlock_base_foot_${sx > 0 ? 'l' : 'r'}`, baseFootGeo, matTrim);
            foot.position.set(sx * (L.bodyW * 0.28), 0.021 * S, 0);
            animGroup.add(foot);
        }
        baseFootGeo.dispose();
    }

    // 2. Padlock Hero Body + Front/Rear Sandwich Recesses
    const unlockBody = markNamedPart(makeMesh('unlock_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.085 * S, 3, 2.6), matBody));
    unlockBody.position.set(0, L.bodyCenterY, 0);
    animGroup.add(unlockBody);

    const topTrim = makeMesh('unlock_top_trim_plate', makeRoundedBox(L.bodyW * 0.78, 0.032 * S, L.bodyD * 0.76, 0.012 * S, 2, 2.5), matMetal);
    topTrim.position.set(0, L.bodyTopY + 0.004 * S, 0);
    animGroup.add(topTrim);

    const frontRecess = markNamedPart(makeMesh('unlock_front_recess', makeRecessedPanel(L.bodyW * 0.76, L.bodyH * 0.74, 0.046 * S, 0.036 * S, 0.030 * S, 0.008 * S), matTrim));
    frontRecess.position.set(0, L.bodyCenterY - 0.01 * S, L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(frontRecess);

    const rearRecess = markNamedPart(makeMesh('unlock_rear_recess', makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.66, 0.044 * S, 0.034 * S, 0.026 * S, 0.008 * S), matTrim));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(rearRecess);

    // Rear spec plate & cooling ribs (Back 3/4 detail)
    const rearPlate = makeMesh('unlock_rear_plate', makeRoundedBox(L.bodyW * 0.50, L.bodyH * 0.24, 0.022 * S, 0.008 * S, 2, 2.5), matMetal);
    rearPlate.position.set(0, L.bodyCenterY + 0.07 * S, -L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(rearPlate);

    const matRearDecal = makeCanvasDecal('mat_unlock_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA7B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 32, 28, h - 64);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('AES-256 OPEN', 76, 68, w - 104);
        ctx2d.fillStyle = '#8B949E';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('ID: OP3D-ULK-01', 76, 118, w - 104);
    }, { width: 512, height: 160, transparent: false });
    mountSurfaceDecal('unlock_rear_decal', rearPlate, matRearDecal, [L.bodyW * 0.44, L.bodyH * 0.18], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ribGeo = makeRoundedBox(L.bodyW * 0.48, 0.026 * S, 0.020 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 2; i++) {
        const rib = makeMesh(`unlock_rear_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(0, L.bodyCenterY - (0.065 + i * 0.052) * S, -L.bodyD * 0.5 + 0.006 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Front Keyhole Assembly, Status LED & Corner Hardware
    const frontFaceZ = L.bodyD * 0.5 + 0.006 * S;
    const keyholeY = L.bodyCenterY - 0.015 * S;

    const bezelGeo = new THREE.TorusGeometry(L.rBezel, 0.020 * S, 10, 24);
    const keyholeBezel = markNamedPart(makeMesh('unlock_keyhole_bezel', bezelGeo, matMetal));
    keyholeBezel.position.set(0, keyholeY + 0.02 * S, frontFaceZ + 0.004 * S);
    animGroup.add(keyholeBezel);
    bezelGeo.dispose();

    const backplateGeo = new THREE.CylinderGeometry(L.rBezel * 0.92, L.rBezel * 0.92, 0.018 * S, 20);
    backplateGeo.rotateX(Math.PI * 0.5);
    const keyholeBackplate = makeMesh('unlock_keyhole_backplate', backplateGeo, matTrim);
    keyholeBackplate.position.set(0, keyholeY + 0.02 * S, frontFaceZ - 0.008 * S);
    animGroup.add(keyholeBackplate);
    backplateGeo.dispose();

    const slotPts = [
        [-0.028 * S, 0.01 * S],
        [0.028 * S, 0.01 * S],
        [0.044 * S, -0.105 * S],
        [-0.044 * S, -0.105 * S]
    ];
    const slotGeo = makeBeveledExtrude(slotPts, 0.024 * S, 0.006 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
    const keyholeSlot = markNamedPart(makeMesh('unlock_keyhole_slot', slotGeo, matMetal));
    keyholeSlot.position.set(0, keyholeY, frontFaceZ - 0.002 * S);
    animGroup.add(keyholeSlot);

    // Glowing Unlocked Core Gem inside keyhole bore
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, keyholeY + 0.025 * S, frontFaceZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    corePivot.add(makeMesh('unlock_core_gem', coreGeo, matGlow, false));

    const statusBar = makeMesh('unlock_status_bar', makeRoundedBox(L.bodyW * 0.36, 0.028 * S, 0.022 * S, 0.010 * S, 2, 2.5), matGlow, false);
    statusBar.position.set(0, L.bodyCenterY + L.bodyH * 0.30, frontFaceZ - 0.002 * S);
    animGroup.add(statusBar);

    const studGeo = new THREE.SphereGeometry(0.019 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`unlock_front_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.bodyW * 0.39), L.bodyCenterY + sy * (L.bodyH * 0.37), L.bodyD * 0.5 + 0.003 * S);
            animGroup.add(stud);
        }
        const sideGrip = makeMesh(`unlock_side_grip_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.bodyH * 0.56, L.bodyD * 0.58, 0.012 * S, 2, roleProfile.smoothness), matTrim);
        sideGrip.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.bodyCenterY, 0);
        animGroup.add(sideGrip);
    }
    studGeo.dispose();

    // 4. Shackle Collars + Articulated Open U-Shackle (Iconic Unlock Pose)
    const collarGeo = new THREE.CylinderGeometry(L.rCollar, L.rCollar * 1.12, 0.052 * S, 16);
    const shackleX = L.shackleSpan * 0.5;
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`unlock_shackle_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matMetal);
        collar.position.set(sx * shackleX, L.bodyTopY + 0.022 * S, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // Open bore indicator on the unlocked right side (-X in character space, viewer-right)
    const boreGeo = new THREE.CylinderGeometry(L.rShackle * 0.96, L.rShackle * 0.96, 0.024 * S, 14);
    const openBore = makeMesh('unlock_shackle_bore_r', boreGeo, matGlow, false);
    openBore.position.set(-shackleX, L.bodyTopY + 0.040 * S, 0);
    animGroup.add(openBore);
    boreGeo.dispose();

    // Shackle pivot anchored on the left post (+X), unlocked lift & yaw sunk into offset group
    const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [shackleX, L.bodyTopY, 0], {
        role: 'shackle_unlock', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_offset', {
        pos: [0, L.shackleLift, 0],
        rot: [0, -0.34, 0]
    });

    // U-arch curve in shackleOffset space: anchored post at x=0 extends deep (-0.13*S) into collar, free post at x=-shackleSpan stops cleanly above open bore
    const archPts = [];
    archPts.push([0, -0.13 * S, 0]);
    archPts.push([0, 0.12 * S, 0]);
    const archSteps = 12;
    const rArch = L.shackleSpan * 0.5;
    const archCenterY = 0.14 * S;
    for (let i = 0; i <= archSteps; i++) {
        const ang = (i / archSteps) * Math.PI;
        archPts.push([-rArch + Math.cos(ang) * rArch, archCenterY + Math.sin(ang) * rArch, 0]);
    }
    archPts.push([-L.shackleSpan, 0.03 * S, 0]);

    const shackleGeo = makeTaperedTube(archPts, L.rShackle, 28, 14, { capEnds: true });
    const shackleMesh = markNamedPart(makeMesh('unlock_shackle_arch', shackleGeo, matMetal));
    shackleOffset.add(shackleMesh);

    // Machined locking notch ring near tip of the unlocked free leg
    const notchGeo = new THREE.CylinderGeometry(L.rShackle * 0.78, L.rShackle * 0.78, 0.028 * S, 12);
    const shackleNotch = makeMesh('unlock_shackle_notch', notchGeo, matTrim);
    shackleNotch.position.set(-L.shackleSpan, 0.065 * S, 0);
    shackleOffset.add(shackleNotch);
    notchGeo.dispose();

    // 5. Optional Orbiting Halo Ring & Data Nodes
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyCenterY + 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        const ringMesh = makeMesh('unlock_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.48, 0, 0.24);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNode, 0)));
        for (const [idx, ang] of [0.4, Math.PI + 0.4].entries()) {
            const orb = makeMesh(`unlock_orbit_node_${idx + 1}`, nodeGeo, matGlow, false);
            const lx = Math.cos(ang) * L.rOrbit;
            const ly = Math.sin(ang) * L.rOrbit;
            const p = new THREE.Vector3(lx, ly, 0).applyEuler(ringMesh.rotation);
            orb.position.copy(p);
            orb.userData.allowFloat = true;
            ringPivot.add(orb);
        }
        nodeGeo.dispose();
    }

    // 6. Standard Showcase Socket & Collider
    addSocket('label_anchor', animGroup, [0, L.shackleTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_unlock_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}