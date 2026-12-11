// Asset: open_padlock_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center
// Sculpted G2 open padlock 3D icon with hinged shackle, recessed keyhole core, rear service hatch, and optional display plinth.

export const meta = {
    id: 'open_padlock_icon',
    name: 'Open Padlock 3D Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'security_icon', 'unlocked_state'],
    sceneTags: ['ui', 'icon', 'padlock', 'unlocked', 'security', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_unlock', options: ['mint_unlock', 'saas_cobalt', 'royal_brass', 'obsidian_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Unlock Hero', values: { colorway: 'mint_unlock', accentColor: '', bodyDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Cobalt Icon', values: { colorway: 'saas_cobalt', accentColor: '', bodyDepth: 0.18, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Vault', values: { colorway: 'royal_brass', accentColor: '', bodyDepth: 0.32, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cyber Unlock', values: { colorway: 'obsidian_neon', accentColor: '#00E5FF', bodyDepth: 0.26, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Standalone Orbital Brass', values: { colorway: 'royal_brass', accentColor: '#FF9E2C', bodyDepth: 0.24, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['closed_padlock_icon', 'shield_checkmark_icon', 'key_access_icon', 'fingerprint_vault_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_unlock', 'saas_cobalt', 'royal_brass', 'obsidian_neon'], 'mint_unlock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.18, 0.32, 0.24);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        mint_unlock: { body: '#3B8C5A', metal: '#C8D4E0', trim: '#252C35', cavity: '#1B222A', glow: '#3FB950', glass: '#B6F2D0' },
        saas_cobalt: { body: '#2F6FD6', metal: '#DCE4EC', trim: '#222834', cavity: '#181E29', glow: '#00E5FF', glass: '#9CE3FF' },
        royal_brass: { body: '#D4A24C', metal: '#F2E8DC', trim: '#332820', cavity: '#241C16', glow: '#FF9E2C', glass: '#FFE3B0' },
        obsidian_neon: { body: '#3A414A', metal: '#B8C4D0', trim: '#1D2129', cavity: '#12151B', glow: '#00E5FF', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_unlock;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthHVal = hasPedestal ? 0.16 * S : 0;
    const riserHVal = hasPedestal ? 0.12 * S : 0;
    const footHVal = 0.032 * S;
    const bodyHVal = 0.54 * S;
    const bodyBaseYVal = hasPedestal ? (plinthHVal + riserHVal) : footHVal;
    const bodyCenterYVal = bodyBaseYVal + bodyHVal * 0.5;
    const bodyTopYVal = bodyBaseYVal + bodyHVal;

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: plinthHVal,
        plinthD: 0.54 * S,
        riserH: riserHVal,
        footH: footHVal,
        bodyW: 0.64 * S,
        bodyH: bodyHVal,
        bodyD: bodyDepth * S,
        bodyBaseY: bodyBaseYVal,
        bodyCenterY: bodyCenterYVal,
        bodyTopY: bodyTopYVal,
        shackleHalfW: 0.175 * S,
        rShackle: 0.044 * S,
        rCollar: 0.068 * S,
        shackleLiftY: 0.092 * S,
        shackleArchH: 0.36 * S,
        topSocketY: bodyTopYVal + 0.092 * S + 0.36 * S + 0.14 * S
    });

    const matBody = makeMat('mat_padlock_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
    });
    const matMetal = makeMat('mat_padlock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_padlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCavity = makeMat('mat_padlock_cavity', 'secondary_trim', {
        color: pal.cavity, roughness: 0.62, metalness: 0.18
    });
    const matGlass = makeMat('mat_padlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_padlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_unlock;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_padlock_body) matByName.mat_padlock_body.color.set(p.body);
        if (matByName.mat_padlock_metal) matByName.mat_padlock_metal.color.set(p.metal);
        if (matByName.mat_padlock_trim) matByName.mat_padlock_trim.color.set(p.trim);
        if (matByName.mat_padlock_cavity) matByName.mat_padlock_cavity.color.set(p.cavity);
        if (matByName.mat_padlock_glass) matByName.mat_padlock_glass.color.set(p.glass);
        if (matByName.mat_padlock_glow) {
            matByName.mat_padlock_glow.color.set(g);
            setDayEmissive(matByName.mat_padlock_glow, g, 0.35);
            setNightEmissive(matByName.mat_padlock_glow, g, 1.50);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('padlock_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matTrim));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pFootGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`padlock_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matMetal);
                pFoot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(pFoot);
            }
        }
        pFootGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('padlock_plaque_bezel', makeRoundedBox(0.34 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_padlock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(54, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('UNLOCKED', 96, h * 0.42, w - 120);
            ctx2d.fillStyle = '#9FB0C4';
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('ACCESS GRANTED', 96, h * 0.74, w - 120);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('padlock_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('padlock_riser_stem', makeRoundedBox(0.22 * S, L.riserH + 0.04 * S, 0.16 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.riserH * 0.5, 0);
        const collarBot = makeMesh('padlock_riser_collar_bot', makeRoundedBox(0.30 * S, 0.032 * S, 0.22 * S, 0.012 * S, 2, 2.5), matCavity);
        collarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const collarTop = makeMesh('padlock_riser_collar_top', makeRoundedBox(0.30 * S, 0.032 * S, 0.22 * S, 0.012 * S, 2, 2.5), matCavity);
        collarTop.position.set(0, L.bodyBaseY - 0.006 * S, 0);
        animGroup.add(stem, collarBot, collarTop);
    }

    const body = markNamedPart(makeMesh('padlock_body', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.095 * S, 3, 2.6), matBody));
    body.position.set(0, L.bodyCenterY, 0);
    animGroup.add(body);

    const bFootGeo = makeRoundedBox(0.16 * S, L.footH + 0.016 * S, L.bodyD * 0.68, 0.014 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const bFoot = makeMesh(`padlock_foot_${sx > 0 ? 'l' : 'r'}`, bFootGeo, matTrim);
        bFoot.position.set(sx * (L.bodyW * 0.28), L.bodyBaseY - L.footH * 0.42, 0);
        animGroup.add(bFoot);
    }
    bFootGeo.dispose();

    const gripGeo = makeRoundedBox(0.044 * S, L.bodyH * 0.58, L.bodyD * 0.66, 0.014 * S, 2, 2.4);
    const ribGeo = makeRoundedBox(0.018 * S, 0.022 * S, L.bodyD * 0.52, 0.006 * S, 2, 2.2);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const grip = makeMesh(`padlock_side_grip_${sideTag}`, gripGeo, matTrim);
        grip.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyCenterY, 0);
        animGroup.add(grip);
        for (let i = -1; i <= 1; i++) {
            const rib = makeMesh(`padlock_grip_rib_${sideTag}_${i + 1}`, ribGeo, matMetal);
            rib.position.set(sx * (L.bodyW * 0.5 + 0.024 * S), L.bodyCenterY + i * 0.072 * S, 0);
            animGroup.add(rib);
        }
    }
    gripGeo.dispose();
    ribGeo.dispose();

    const collarProfile = [
        [0, -0.028 * S],
        [L.rCollar * 1.06, -0.028 * S],
        [L.rCollar * 1.06, 0.008 * S],
        [L.rCollar * 0.94, 0.028 * S],
        [L.rCollar * 0.72, 0.032 * S],
        [0, 0.032 * S]
    ];
    const collarGeo = makeLatheProfile(collarProfile, 18);
    const collarL = markNamedPart(makeMesh('padlock_collar_l', collarGeo, matMetal));
    collarL.position.set(L.shackleHalfW, L.bodyTopY, 0);
    const collarR = markNamedPart(makeMesh('padlock_collar_r', collarGeo, matMetal));
    collarR.position.set(-L.shackleHalfW, L.bodyTopY, 0);
    animGroup.add(collarL, collarR);
    collarGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, 0], [L.rShackle * 0.92, 0], [L.rShackle * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const boreR = makeMesh('padlock_socket_bore_r', boreGeo, matCavity);
    boreR.position.set(-L.shackleHalfW, L.bodyTopY + 0.024 * S, 0);
    const unlockRingR = makeMesh('padlock_unlock_ring_r', new THREE.TorusGeometry(L.rShackle * 1.12, 0.009 * S, 8, 20), matGlow, false);
    unlockRingR.rotation.x = Math.PI * 0.5;
    unlockRingR.position.set(-L.shackleHalfW, L.bodyTopY + 0.034 * S, 0);
    animGroup.add(boreR, unlockRingR);
    boreGeo.dispose();

    const frontCavity = markNamedPart(makeMesh('padlock_front_cavity', makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.68, 0.048 * S, 0.036 * S, 0.028 * S, 0.008 * S), matCavity));
    frontCavity.position.set(0, L.bodyCenterY - 0.01 * S, L.bodyD * 0.5 - 0.014 * S);
    animGroup.add(frontCavity);

    const keyholePlate = makeMesh('padlock_keyhole_bezel', makeLatheProfile([
        [0, -0.016 * S], [0.125 * S, -0.016 * S], [0.125 * S, 0.010 * S], [0.105 * S, 0.024 * S], [0, 0.024 * S]
    ], 20), matMetal);
    keyholePlate.rotation.x = Math.PI * 0.5;
    keyholePlate.position.set(0, L.bodyCenterY + 0.015 * S, L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(keyholePlate);

    const slotPts = [
        [-0.026 * S, -0.095 * S], [0.026 * S, -0.095 * S],
        [0.018 * S, -0.012 * S], [0.044 * S, 0.020 * S],
        [0.034 * S, 0.058 * S], [0, 0.072 * S],
        [-0.034 * S, 0.058 * S], [-0.044 * S, 0.020 * S],
        [-0.018 * S, -0.012 * S]
    ];
    const keyholeSlot = makeMesh('padlock_keyhole_slot', makeBeveledExtrude(slotPts, 0.026 * S, 0.005 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }), matTrim);
    keyholeSlot.position.set(0, L.bodyCenterY - 0.005 * S, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(keyholeSlot);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyCenterY + 0.032 * S, L.bodyD * 0.5 + 0.038 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    corePivot.add(makeMesh('padlock_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0))), matGlow, false));

    const statusBar = makeMesh('padlock_status_bar', makeRoundedBox(0.20 * S, 0.024 * S, 0.018 * S, 0.008 * S, 2, 2.4), matGlow, false);
    statusBar.position.set(0, L.bodyCenterY + L.bodyH * 0.30, L.bodyD * 0.5 + 0.004 * S);
    const statusLens = makeMesh('padlock_status_lens', makeRoundedBox(0.24 * S, 0.044 * S, 0.026 * S, 0.012 * S, 2, 2.5), matGlass, false);
    statusLens.position.set(0, L.bodyCenterY + L.bodyH * 0.30, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(statusBar, statusLens);

    const rivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivet = makeMesh(`padlock_front_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            rivet.position.set(sx * (L.bodyW * 0.39), L.bodyCenterY + sy * (L.bodyH * 0.37), L.bodyD * 0.5 + 0.002 * S);
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();

    const rearHatch = markNamedPart(makeMesh('padlock_rear_hatch', makeRecessedPanel(L.bodyW * 0.62, L.bodyH * 0.54, 0.044 * S, 0.032 * S, 0.024 * S, 0.007 * S), matCavity));
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(rearHatch);

    const boltGeo = makeLatheProfile([
        [0, -0.010 * S], [0.022 * S, -0.010 * S], [0.022 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`padlock_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
        bolt.rotation.x = -Math.PI * 0.5;
        bolt.position.set(sx * (L.bodyW * 0.24), L.bodyCenterY + L.bodyH * 0.34, -L.bodyD * 0.5 - 0.002 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const matRearBadge = makeCanvasDecal('mat_padlock_rear_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6C7D92';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D8E3EE';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-V1 // OPEN', 30, h * 0.36, w - 60);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 12; i++) {
            const bw = (i % 3 === 0) ? 14 : 7;
            ctx2d.fillRect(30 + i * 24, h * 0.62, bw, 32);
        }
    }, { width: 384, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('padlock_rear_badge', rearHatch, matRearBadge, [0.24 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.020 * S, parent: animGroup
    });

    const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [L.shackleHalfW, L.bodyTopY, 0], {
        role: 'shackle_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-60, 60] }
    }));
    const shackleOffset = makeOffsetGroup(shacklePivot, 'shackle_offset', { rot: [0, -0.42, 0], pos: [0, L.shackleLiftY, 0] });

    const rArch = L.shackleHalfW;
    const archY = 0.16 * S;
    const archPts = [
        [0, -0.18 * S, 0],
        [0, -0.04 * S, 0],
        [0, archY, 0]
    ];
    const arcSteps = 12;
    for (let i = 1; i < arcSteps; i++) {
        const theta = (i / arcSteps) * Math.PI;
        archPts.push([
            -rArch + Math.cos(theta) * rArch,
            archY + Math.sin(theta) * rArch,
            0
        ]);
    }
    archPts.push([-2 * rArch, archY, 0]);
    archPts.push([-2 * rArch, 0.015 * S, 0]);

    const shackleArch = markNamedPart(makeMesh('padlock_shackle_arch', makeTaperedTube(archPts, L.rShackle, 30, 14, { profile: 'round', capEnds: true }), matMetal));
    shackleOffset.add(shackleArch);

    const notchCap = makeMesh('padlock_shackle_notch_cap', makeLatheProfile([
        [0, -0.022 * S], [L.rShackle * 0.84, -0.022 * S], [L.rShackle * 1.08, -0.008 * S],
        [L.rShackle * 0.78, 0.004 * S], [L.rShackle * 1.05, 0.018 * S], [0, 0.018 * S]
    ], 16), matMetal);
    notchCap.position.set(-2 * rArch, 0.020 * S, 0);

    const shackleBaseRing = makeMesh('padlock_shackle_base_ring', makeLatheProfile([
        [0, -0.014 * S], [L.rShackle * 1.18, -0.014 * S], [L.rShackle * 1.18, 0.014 * S], [0, 0.014 * S]
    ], 16), matCavity);
    shackleBaseRing.position.set(0, -0.032 * S, 0);
    shackleOffset.add(notchCap, shackleBaseRing);

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyCenterY + 0.10 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rOrbit = 0.50 * S;
        const ringGroup = new THREE.Group();
        ringGroup.name = 'padlock_orbit_tilt';
        ringGroup.rotation.set(0.38, 0, -0.22);
        ringPivot.add(ringGroup);

        const ringGeo = new THREE.TorusGeometry(rOrbit, 0.018 * S, 8, 28);
        const ringMesh = makeMesh('padlock_orbit_ring', ringGeo, matMetal);
        ringMesh.userData.allowFloat = true;
        ringGroup.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.OctahedronGeometry(0.036 * S, 0);
        for (const [idx, ang] of [0.4, Math.PI + 0.4].entries()) {
            const orbNode = makeMesh(`padlock_orbit_node_${idx + 1}`, bakeConvexEdgeHighlight(makeFaceted(nodeGeo)), matGlow, false);
            orbNode.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit, 0);
            orbNode.userData.allowFloat = true;
            ringGroup.add(orbNode);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_padlock_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}