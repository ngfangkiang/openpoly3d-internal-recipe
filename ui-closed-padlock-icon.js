// Asset: ui_closed_padlock_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ui_closed_padlock_icon',
    name: 'Closed Padlock 3D UI Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'security_icon', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'padlock', 'lock', 'security', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'security_cobalt', options: ['security_cobalt', 'vault_gold', 'emerald_shield'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.34, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Security Lock', values: { colorway: 'security_cobalt', accentColor: '', extrudeDepth: 0.24, hasOrbitRing: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Floating Icon', values: { colorway: 'emerald_shield', accentColor: '', extrudeDepth: 0.18, hasOrbitRing: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vault Padlock', values: { colorway: 'vault_gold', accentColor: '', extrudeDepth: 0.34, hasOrbitRing: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Encrypted Lock', values: { colorway: 'security_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.26, hasOrbitRing: true, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Gold Pedestal', values: { colorway: 'vault_gold', accentColor: '#FF9E2C', extrudeDepth: 0.26, hasOrbitRing: false, hasPedestal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ui_open_padlock_icon', 'ui_security_shield_icon', 'ui_key_token_icon', 'ui_cloud_vault_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['security_cobalt', 'vault_gold', 'emerald_shield'], 'security_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.34, 0.24);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        security_cobalt: { body: '#2F6FD6', shackle: '#C4CFD9', accent: '#D4A24C', trim: '#232832', glow: '#00E5FF' },
        vault_gold: { body: '#D4A24C', shackle: '#DCE4EC', accent: '#6E4726', trim: '#2A231E', glow: '#FF9E2C' },
        emerald_shield: { body: '#3B8C5A', shackle: '#C8D6D0', accent: '#D4A24C', trim: '#1F2A26', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.security_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        stemH: 0.16 * S,
        bodyW: 0.64 * S,
        bodyH: 0.54 * S,
        bodyD: extrudeDepth * S,
        shackleHalfSpan: 0.185 * S,
        shackleLiftH: 0.33 * S,
        rShackle: 0.052 * S,
        rPlate: 0.145 * S,
        rKeyhole: 0.058 * S,
        rOrbit: 0.56 * S
    });

    const matBody = makeMat('mat_padlock_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.14, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18
    });
    const matShackle = makeMat('mat_padlock_shackle', 'metal_hardware', {
        color: pal.shackle, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_padlock_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_padlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_padlock_glass', 'glass_clear', {
        color: '#AEE6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_padlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.security_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_padlock_body) matByName.mat_padlock_body.color.set(p.body);
        if (matByName.mat_padlock_shackle) matByName.mat_padlock_shackle.color.set(p.shackle);
        if (matByName.mat_padlock_accent) matByName.mat_padlock_accent.color.set(p.accent);
        if (matByName.mat_padlock_trim) matByName.mat_padlock_trim.color.set(p.trim);
        if (matByName.mat_padlock_glow) {
            matByName.mat_padlock_glow.color.set(g);
            setDayEmissive(matByName.mat_padlock_glow, g, 0.35);
            setNightEmissive(matByName.mat_padlock_glow, g, 1.50);
        }
    });

    const baseLiftY = hasPedestal ? (L.plinthH + L.stemH) : 0;
    const bodyCenterY = baseLiftY + L.bodyH * 0.5;
    const bodyTopY = bodyCenterY + L.bodyH * 0.5;

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matTrim));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matShackle);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6), matShackle));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_padlock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(54, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LOCKED · 256', 92, h * 0.52, w - 116);
        }, {
            width: 512, height: 150,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('showcase_stem', makeRoundedBox(0.16 * S, L.stemH + 0.04 * S, 0.16 * S, 0.026 * S, 2, 2.5), matShackle);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.014 * S, 2, roleProfile.smoothness);
        const stemCollarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matAccent);
        stemCollarBot.position.set(0, L.plinthH + 0.016 * S, 0);
        const stemCollarTop = makeMesh('showcase_stem_collar_top', collarGeo, matAccent);
        stemCollarTop.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
        animGroup.add(stem, stemCollarBot, stemCollarTop);
        collarGeo.dispose();
    }

    const bodyShell = markNamedPart(makeMesh('padlock_body_shell', makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.082 * S, 3, 2.6), matBody));
    bodyShell.position.set(0, bodyCenterY, 0);
    animGroup.add(bodyShell);

    const gripBand = markNamedPart(makeMesh('padlock_grip_band', makeRoundedBox(L.bodyW + 0.018 * S, L.bodyH * 0.20, L.bodyD + 0.018 * S, 0.044 * S, 2, 2.5), matTrim));
    gripBand.position.set(0, bodyCenterY - L.bodyH * 0.14, 0);
    const capTop = makeMesh('padlock_cap_top', makeRoundedBox(L.bodyW * 0.84, 0.036 * S, L.bodyD * 0.84, 0.016 * S, 2, 2.5), matShackle);
    capTop.position.set(0, bodyTopY + 0.008 * S, 0);
    const capBot = makeMesh('padlock_cap_bot', makeRoundedBox(L.bodyW * 0.84, 0.036 * S, L.bodyD * 0.84, 0.016 * S, 2, 2.5), matTrim);
    capBot.position.set(0, baseLiftY + 0.008 * S, 0);
    animGroup.add(gripBand, capTop, capBot);

    const frontRecess = markNamedPart(makeMesh('padlock_front_recess', makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.66, 0.048 * S, 0.036 * S, 0.028 * S, 0.008 * S), matTrim));
    frontRecess.position.set(0, bodyCenterY + 0.012 * S, L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(frontRecess);

    const escutcheonGeo = makeLatheProfile([
        [0, 0],
        [L.rPlate, 0],
        [L.rPlate, 0.016 * S],
        [L.rPlate * 0.86, 0.026 * S],
        [L.rPlate * 0.68, 0.026 * S],
        [0, 0.026 * S]
    ], 24);
    const escutcheon = markNamedPart(makeMesh('padlock_keyhole_plate', escutcheonGeo, matShackle));
    escutcheon.rotation.x = Math.PI * 0.5;
    escutcheon.position.set(0, bodyCenterY + 0.018 * S, L.bodyD * 0.5 - 0.012 * S);
    animGroup.add(escutcheon);

    const keyholeCollarGeo = new THREE.TorusGeometry(L.rKeyhole * 1.15, 0.016 * S, 10, 20);
    const keyholeCollar = makeMesh('padlock_keyhole_collar', keyholeCollarGeo, matAccent);
    keyholeCollar.position.set(0, bodyCenterY + 0.046 * S, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(keyholeCollar);
    keyholeCollarGeo.dispose();

    const slotPts = [
        [-0.026 * S, 0.018 * S],
        [0.026 * S, 0.018 * S],
        [0.042 * S, -0.088 * S],
        [-0.042 * S, -0.088 * S]
    ];
    const keyholeSlot = markNamedPart(makeMesh('padlock_keyhole_slot', makeBeveledExtrude(slotPts, 0.028 * S, 0.005 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 }), matTrim));
    keyholeSlot.position.set(0, bodyCenterY + 0.026 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(keyholeSlot);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bodyCenterY + 0.046 * S, L.bodyD * 0.5 + 0.024 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    }));
    corePivot.add(makeMesh('padlock_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matGlow, false));

    const lensGeo = makeLatheProfile([
        [0, 0],
        [L.rPlate * 0.92, 0],
        [L.rPlate * 0.92, 0.008 * S],
        [L.rPlate * 0.72, 0.018 * S],
        [0, 0.022 * S]
    ], 24);
    const frontLens = makeMesh('padlock_front_lens', lensGeo, matGlass, false);
    frontLens.rotation.x = Math.PI * 0.5;
    frontLens.position.set(0, bodyCenterY + 0.018 * S, L.bodyD * 0.5 + 0.014 * S);
    animGroup.add(frontLens);

    const shacklePts = [];
    const shackleEmbedY = bodyTopY - 0.055 * S;
    const archStartY = bodyTopY + 0.145 * S;
    shacklePts.push([-L.shackleHalfSpan, shackleEmbedY, 0]);
    shacklePts.push([-L.shackleHalfSpan, bodyTopY + 0.04 * S, 0]);
    shacklePts.push([-L.shackleHalfSpan, archStartY, 0]);
    const archSteps = 14;
    for (let i = 1; i < archSteps; i++) {
        const theta = Math.PI - (i / archSteps) * Math.PI;
        shacklePts.push([
            Math.cos(theta) * L.shackleHalfSpan,
            archStartY + Math.sin(theta) * (L.shackleLiftH - 0.145 * S),
            0
        ]);
    }
    shacklePts.push([L.shackleHalfSpan, archStartY, 0]);
    shacklePts.push([L.shackleHalfSpan, bodyTopY + 0.04 * S, 0]);
    shacklePts.push([L.shackleHalfSpan, shackleEmbedY, 0]);

    const shackleGeo = makeTaperedTube(shacklePts, L.rShackle, 28, 14, { widthHint: [0, 0, 1], capEnds: true });
    const shackleMesh = markNamedPart(makeMesh('padlock_shackle_arch', shackleGeo, matShackle));
    animGroup.add(shackleMesh);

    const shackleCollarGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rShackle * 1.48, -0.015 * S],
        [L.rShackle * 1.48, 0.030 * S],
        [L.rShackle * 1.24, 0.052 * S],
        [0, 0.052 * S]
    ], 18);
    for (const sx of [-1, 1]) {
        const collar = markNamedPart(makeMesh(`padlock_shackle_collar_${sx > 0 ? 'l' : 'r'}`, shackleCollarGeo, matAccent));
        collar.position.set(sx * L.shackleHalfSpan, bodyTopY + 0.012 * S, 0);
        animGroup.add(collar);
    }

    const shackleTopY = archStartY + (L.shackleLiftH - 0.145 * S);
    const crownSleeve = makeMesh('padlock_shackle_sleeve_top', makeRoundedBox(0.11 * S, L.rShackle * 2.28, L.rShackle * 2.28, 0.022 * S, 2, 2.5), matAccent);
    crownSleeve.position.set(0, shackleTopY, 0);
    animGroup.add(crownSleeve);

    const rivetGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.022 * S, 6);
    const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivet = makeMesh(`padlock_rivet_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matAccent);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sx * (L.bodyW * 0.39), bodyCenterY + sy * (L.bodyH * 0.37), L.bodyD * 0.5 + 0.004 * S);
            animGroup.add(rivet);
        }

        const led = makeMesh(`padlock_status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * 0.075 * S, bodyCenterY + L.bodyH * 0.39, L.bodyD * 0.5 + 0.006 * S);
        animGroup.add(led);

        const sideLatch = makeMesh(`padlock_side_latch_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, L.bodyH * 0.44, L.bodyD * 0.42, 0.012 * S, 2, roleProfile.smoothness), matShackle);
        sideLatch.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), bodyCenterY, 0);
        animGroup.add(sideLatch);

        const rearScrew = makeMesh(`padlock_rear_screw_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matShackle);
        rearScrew.rotation.x = Math.PI * 0.5;
        rearScrew.position.set(sx * (L.bodyW * 0.34), bodyCenterY + L.bodyH * 0.33, -L.bodyD * 0.5 - 0.004 * S);
        animGroup.add(rearScrew);
    }
    rivetGeo.dispose();
    ledGeo.dispose();

    const rearRecess = makeMesh('padlock_rear_recess', makeRecessedPanel(L.bodyW * 0.62, L.bodyH * 0.52, 0.042 * S, 0.030 * S, 0.022 * S, 0.006 * S), matTrim);
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, bodyCenterY - 0.015 * S, -L.bodyD * 0.5 + 0.010 * S);
    const rearPlate = markNamedPart(makeMesh('padlock_rear_plate', makeRoundedBox(L.bodyW * 0.46, L.bodyH * 0.28, 0.024 * S, 0.008 * S, 2, 2.5), matShackle));
    rearPlate.position.set(0, bodyCenterY - 0.015 * S, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(rearRecess, rearPlate);

    const matRearSerial = makeCanvasDecal('mat_padlock_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9EB0C4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VAULT · SEC-01', w * 0.5, h * 0.36, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('AES-256 VERIFIED', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 220, roughness: 0.38, metalness: 0.15 });
    mountSurfaceDecal('padlock_rear_decal', rearPlate, matRearSerial, [L.bodyW * 0.39, L.bodyH * 0.22], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasOrbitRing) {
        const ringCenterY = bodyCenterY + 0.12 * S;
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, ringCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.020 * S, 10, 32);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matShackle);
        ringMesh.rotation.set(0.38, 0, 0.22);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.OctahedronGeometry(0.042 * S, 0);
        const facetedNodeGeo = bakeConvexEdgeHighlight(makeFaceted(nodeGeo));
        nodeGeo.dispose();
        for (const [idx, sgn] of [-1, 1].entries()) {
            const orbNode = makeMesh(`showcase_orbit_node_${idx + 1}`, facetedNodeGeo, matGlow, false);
            orbNode.position.set(sgn * L.rOrbit, 0, 0);
            orbNode.userData.allowFloat = true;
            ringMesh.add(orbNode);
        }
    }

    addSocket('label_anchor', animGroup, [0, shackleTopY + L.rShackle + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_padlock_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}