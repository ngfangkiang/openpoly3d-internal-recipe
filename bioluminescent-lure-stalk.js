// Asset: bioluminescent_lure_stalk | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted abyssal reef mound with arching bioluminescent lure stalk, translucent lantern bell, pulsing core_pivot & companion polyps.

export const meta = {
    id: 'bioluminescent_lure_stalk',
    name: 'Bioluminescent Lure Stalk',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_light', 'underwater_flora', 'equippable_sockets'],
    sceneTags: ['underwater', 'abyssal', 'bioluminescent', 'flora', 'reef', 'lure', 'stalk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'coral_magenta', 'amber_kelp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.05, max: 1.95, step: 0.15 },
        stalkCount: { type: 'select', group: 'structure', default: 'cluster', options: ['solo', 'twin', 'cluster'] },
        hasCoralFrills: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cyan Cluster',
            values: { colorway: 'abyssal_cyan', accentColor: '', stalkHeight: 1.45, stalkCount: 'cluster', hasCoralFrills: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Solo Sprout',
            values: { colorway: 'abyssal_cyan', accentColor: '', stalkHeight: 1.05, stalkCount: 'solo', hasCoralFrills: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Giant Reef Spire',
            values: { colorway: 'coral_magenta', accentColor: '', stalkHeight: 1.95, stalkCount: 'cluster', hasCoralFrills: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Biolume Glow',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', stalkHeight: 1.6, stalkCount: 'cluster', hasCoralFrills: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin Amber Kelp',
            values: { colorway: 'amber_kelp', accentColor: '#FF9E2C', stalkHeight: 1.3, stalkCount: 'twin', hasCoralFrills: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_angler_fish', 'glowing_coral_arch', 'deep_sea_hydrothermal_vent', 'bioluminescent_jellyfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        inferWorldTerrainRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'coral_magenta', 'amber_kelp'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 1.05, 1.95, 1.45);
    const stalkCount = pick(options.stalkCount, ['solo', 'twin', 'cluster'], 'cluster');
    const hasCoralFrills = options.hasCoralFrills !== undefined ? Boolean(options.hasCoralFrills) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkHeight, stalkCount, hasCoralFrills, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_cyan: {
            rock: '#3E4B5E', stalk: '#1E5E6E', frill: '#2B8E9E', tendril: '#223246',
            shell: '#C4A572', glass: '#7CEEFF', glow: '#00E5FF'
        },
        coral_magenta: {
            rock: '#494158', stalk: '#5E2D58', frill: '#A84278', tendril: '#331E3A',
            shell: '#D4A876', glass: '#FF98C8', glow: '#FF3B6B'
        },
        amber_kelp: {
            rock: '#4A4B3E', stalk: '#2F644C', frill: '#6C8E3C', tendril: '#29392E',
            shell: '#CFA666', glass: '#FFD882', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.54 * S,
        moundH: 0.34 * S,
        stalkH: stalkHeight * S,
        rRoot: 0.13 * S,
        rNeck: 0.032 * S,
        lureX: 0.06 * S,
        lureZ: 0.38 * S,
        rBulb: 0.145 * S,
        bulbH: 0.31 * S,
        rCore: 0.064 * S,
        hasSecondStalk: stalkCount === 'twin' || stalkCount === 'cluster',
        hasThirdStalk: stalkCount === 'cluster',
        hasCoralFrills
    });

    const matRock = makeMat('mat_lure_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matStalk = makeMat('mat_lure_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle',
        aoBottom: 0.62, aoTop: 1.04
    });
    const matFrill = makeMat('mat_lure_frill', 'primary_surface', {
        color: pal.frill, roughness: 0.54, metalness: 0.04, microKind: 'scales'
    });
    const matTendril = makeMat('mat_lure_tendril', 'secondary_trim', {
        color: pal.tendril, roughness: 0.34, metalness: 0.14, microKind: 'rubber'
    });
    const matShell = makeMat('mat_lure_shell', 'metal_hardware', {
        color: pal.shell, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBulbGlass = makeMat('mat_lure_bulb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
        clearcoat: 0.82, clearcoatRoughness: 0.12, transparentLayer: 'outer', renderOrder: 6
    });
    const matLureCore = makeMat('mat_lure_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matLureCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.42] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lure_reef_rock) matByName.mat_lure_reef_rock.color.set(p.rock);
        if (matByName.mat_lure_stalk) matByName.mat_lure_stalk.color.set(p.stalk);
        if (matByName.mat_lure_frill) matByName.mat_lure_frill.color.set(p.frill);
        if (matByName.mat_lure_tendril) matByName.mat_lure_tendril.color.set(p.tendril);
        if (matByName.mat_lure_shell) matByName.mat_lure_shell.color.set(p.shell);
        if (matByName.mat_lure_bulb_glass) matByName.mat_lure_bulb_glass.color.set(p.glass);
        if (matByName.mat_lure_core_glow) {
            matByName.mat_lure_core_glow.color.set(g);
            setDayEmissive(matByName.mat_lure_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_lure_core_glow, g, 1.65);
        }
    });

    // 1. Porous Reef Mound Base (Implicit SDF + grounded cobblestones)
    const reefGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, -0.02 * S], rx: 0.44 * S, ry: 0.19 * S, rz: 0.42 * S },
        { op: 'add', pos: [-0.22 * S, 0.11 * S, 0.14 * S], rx: 0.24 * S, ry: 0.13 * S, rz: 0.22 * S },
        { op: 'add', pos: [0.24 * S, 0.12 * S, -0.15 * S], rx: 0.25 * S, ry: 0.15 * S, rz: 0.23 * S },
        { op: 'add', pos: [0.16 * S, 0.10 * S, 0.20 * S], rx: 0.20 * S, ry: 0.11 * S, rz: 0.18 * S },
        { op: 'sub', pos: [-0.14 * S, 0.21 * S, 0.24 * S], r: 0.085 * S },
        { op: 'sub', pos: [0.26 * S, 0.19 * S, 0.05 * S], r: 0.075 * S },
        { op: 'sub', pos: [-0.04 * S, 0.18 * S, -0.32 * S], r: 0.09 * S }
    ], { resolution: 22, blend: 0.09 * S, noiseAmp: 0.022 * S, noiseFreq: 4.5, creaseAO: 0.30, seed: 17 });
    reefGeo.computeBoundingBox();
    const reefShiftY = -reefGeo.boundingBox.min.y;
    const reefMesh = markNamedPart(makeMesh('reef_base_mound', reefGeo, matRock));
    reefMesh.position.set(0, reefShiftY, 0);
    animGroup.add(reefMesh);
    const moundTopY = reefGeo.boundingBox.max.y + reefShiftY;

    const cobbleSpecs = [
        { pos: [-0.36 * S, 0.09 * S, 0.06 * S], r: 0.13 * S, sx: 1.25, sy: 0.68, sz: 1.05, ry: 0.4 },
        { pos: [0.34 * S, 0.085 * S, 0.16 * S], r: 0.11 * S, sx: 1.15, sy: 0.66, sz: 1.20, ry: -0.6 },
        { pos: [-0.08 * S, 0.09 * S, -0.36 * S], r: 0.135 * S, sx: 1.30, sy: 0.70, sz: 0.95, ry: 1.1 }
    ];
    for (const [ci, cs] of cobbleSpecs.entries()) {
        const cGeo = makeSmoothBlob(cs.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: cs.sx, scaleY: cs.sy, scaleZ: cs.sz, seed: 31 + ci });
        const cMesh = makeMesh(`reef_cobble_${ci + 1}`, cGeo, matRock);
        cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        cMesh.rotation.set((rand() - 0.5) * 0.08, cs.ry, (rand() - 0.5) * 0.08);
        animGroup.add(cMesh);
    }

    // Smooth ledge stone for 512px bioluminescent reef ring decal
    const shelfStone = makeMesh(
        'reef_decal_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.10 * S, 0.26 * S, 0.03 * S, 2, 2.5)),
        matRock
    );
    shelfStone.position.set(-0.20 * S, 0.16 * S, 0.22 * S);
    shelfStone.rotation.set(0.06, 0.28, -0.04);
    animGroup.add(shelfStone);

    const reefDecalMat = makeCanvasDecal('mat_reef_spore_ring', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.022;
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * w * 0.34, cy + Math.sin(ang) * w * 0.34, w * 0.042, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('reef_spore_decal', shelfStone, reefDecalMat, [0.20 * S, 0.20 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Hero Arching Lure Stalk
    const rootY = Math.max(0.14 * S, moundTopY - 0.14 * S);
    const tipY = rootY + L.stalkH * 0.88;
    const stalkPts = [
        [0, rootY - 0.06 * S, -0.06 * S],
        [-0.02 * S, rootY + L.stalkH * 0.24, -0.12 * S],
        [0.01 * S, rootY + L.stalkH * 0.56, -0.09 * S],
        [0.03 * S, rootY + L.stalkH * 0.84, 0.06 * S],
        [0.05 * S, rootY + L.stalkH * 0.98, 0.26 * S],
        [L.lureX, tipY + 0.05 * S, L.lureZ],
        [L.lureX, tipY - 0.03 * S, L.lureZ]
    ];
    const stalkRadii = [
        L.rRoot, L.rRoot * 0.72, L.rRoot * 0.52,
        L.rNeck * 1.35, L.rNeck * 1.08, L.rNeck, L.rNeck * 1.22
    ];
    const stalkMesh = markNamedPart(makeMesh(
        'lure_stalk_main',
        makeTaperedTube(stalkPts, stalkRadii, 24, 10, { capEnds: true }),
        matStalk
    ));
    animGroup.add(stalkMesh);

    // Sculpted Root Buttresses hugging reef mound
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi / 4) * Math.PI * 2 + 0.35;
        const rMid = 0.20 * S;
        const rOut = 0.34 * S;
        const bPts = [
            [Math.cos(ang) * 0.06 * S, rootY + 0.12 * S, -0.06 * S + Math.sin(ang) * 0.06 * S],
            [Math.cos(ang) * rMid, rootY + 0.02 * S, -0.04 * S + Math.sin(ang) * rMid],
            [Math.cos(ang) * rOut, 0.09 * S, Math.sin(ang) * rOut]
        ];
        const bMesh = makeMesh(`stalk_root_buttress_${bi + 1}`, makeTaperedTube(bPts, [0.052 * S, 0.040 * S, 0.022 * S], 10, 8, { capEnds: true }), matStalk);
        animGroup.add(bMesh);
    }

    // Segmented Stalk Node Rings
    const nodeCurve = new THREE.CatmullRomCurve3(stalkPts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const upVec = new THREE.Vector3(0, 1, 0);
    for (const [ni, u] of [0.22, 0.46, 0.70].entries()) {
        const pt = nodeCurve.getPoint(u);
        const tan = nodeCurve.getTangent(u).normalize();
        const rLocal = THREE.MathUtils.lerp(L.rRoot * 0.78, L.rNeck * 1.25, u);
        const ringGeo = makeLatheProfile([
            [0, -0.026 * S],
            [rLocal * 1.05, -0.026 * S],
            [rLocal * 1.38, -0.008 * S],
            [rLocal * 1.44, 0.008 * S],
            [rLocal * 1.05, 0.026 * S],
            [0, 0.026 * S]
        ], 12);
        const ringMesh = makeMesh(`stalk_node_ring_${ni + 1}`, ringGeo, matFrill);
        ringMesh.position.copy(pt);
        ringMesh.quaternion.setFromUnitVectors(upVec, tan);
        animGroup.add(ringMesh);
    }

    // 3. Calyx Cap, Translucent Lure Bell, Chitin Ribs & Pulsing core_pivot
    const calyxGeo = makeLatheProfile([
        [0, 0.05 * S],
        [0.055 * S, 0.042 * S],
        [0.098 * S, 0.015 * S],
        [0.125 * S, -0.032 * S],
        [0.105 * S, -0.048 * S],
        [0, -0.042 * S]
    ], 14);
    const calyxMesh = markNamedPart(makeMesh('lure_calyx_cap', calyxGeo, matTendril));
    calyxMesh.position.set(L.lureX, tipY - 0.015 * S, L.lureZ);
    animGroup.add(calyxMesh);

    const lureCenterY = tipY - 0.03 * S - L.bulbH * 0.52;
    const bellGeo = makeLatheProfile([
        [0, L.bulbH * 0.50],
        [L.rBulb * 0.58, L.bulbH * 0.46],
        [L.rBulb * 0.94, L.bulbH * 0.22],
        [L.rBulb * 1.02, -0.02 * S],
        [L.rBulb * 0.84, -L.bulbH * 0.28],
        [L.rBulb * 0.42, -L.bulbH * 0.46],
        [0, -L.bulbH * 0.50]
    ], 18);
    const bellMesh = markNamedPart(makeMesh('lure_bell_outer', bellGeo, matBulbGlass, false));
    bellMesh.position.set(L.lureX, lureCenterY, L.lureZ);
    animGroup.add(bellMesh);

    // 4 exterior meridian ribs embracing the lantern bell
    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const ribPts = [
            [L.lureX + ca * L.rBulb * 0.66, lureCenterY + L.bulbH * 0.45, L.lureZ + sa * L.rBulb * 0.66],
            [L.lureX + ca * L.rBulb * 1.04, lureCenterY + L.bulbH * 0.14, L.lureZ + sa * L.rBulb * 1.04],
            [L.lureX + ca * L.rBulb * 0.98, lureCenterY - L.bulbH * 0.18, L.lureZ + sa * L.rBulb * 0.98],
            [L.lureX + ca * L.rBulb * 0.36, lureCenterY - L.bulbH * 0.46, L.lureZ + sa * L.rBulb * 0.36]
        ];
        const ribMesh = makeMesh(`lure_bell_rib_${ri + 1}`, makeTaperedTube(ribPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 12, 6, { capEnds: true }), matTendril);
        animGroup.add(ribMesh);
    }

    // Dangling bottom tassel droplet bridged cleanly to bell base
    const tasselTopY = lureCenterY - L.bulbH * 0.46;
    const tasselTipY = tasselTopY - 0.11 * S;
    makeStrutBetween('lure_tassel_stem', [L.lureX, tasselTopY + 0.01 * S, L.lureZ], [L.lureX, tasselTipY + 0.03 * S, L.lureZ], 0.009 * S, matTendril, { parent: animGroup, embed: 0.01 * S });
    const dropGeo = makeLatheProfile([
        [0, 0.032 * S],
        [0.022 * S, 0.012 * S],
        [0.028 * S, -0.010 * S],
        [0.014 * S, -0.032 * S],
        [0, -0.042 * S]
    ], 12);
    const dropMesh = makeMesh('lure_tassel_drop', dropGeo, matLureCore, false);
    dropMesh.position.set(L.lureX, tasselTipY, L.lureZ);
    animGroup.add(dropMesh);

    // Standard core_pivot Energy Core Node inside the translucent bell
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lureX, lureCenterY, L.lureZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));

    const coreHeart = markNamedPart(makeMesh(
        'lure_core_heart',
        makeSmoothBlob(L.rCore, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: 42 }),
        matLureCore,
        false
    ));
    corePivot.add(coreHeart);

    const coreHaloGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rCore * 1.15, -0.014 * S],
        [L.rCore * 1.48, 0],
        [L.rCore * 1.15, 0.014 * S],
        [0, 0.014 * S]
    ], 14);
    const coreHalo = makeMesh('lure_core_ring', coreHaloGeo, matLureCore, false);
    coreHalo.rotation.x = 0.22;
    corePivot.add(coreHalo);

    const beadGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    for (let si = 0; si < 3; si++) {
        const ang = (si / 3) * Math.PI * 2;
        const rOrb = L.rCore * 1.28;
        const bx = Math.cos(ang) * rOrb;
        const by = (si - 1) * 0.032 * S;
        const bz = Math.sin(ang) * rOrb;
        makeStrutBetween(`lure_filament_${si + 1}`, [0, 0, 0], [bx, by, bz], 0.005 * S, matTendril, { parent: corePivot, embed: 0.006 * S, shadow: false });
        const bead = makeMesh(`lure_core_bead_${si + 1}`, beadGeo, matLureCore, false);
        bead.position.set(bx, by, bz);
        corePivot.add(bead);
    }
    beadGeo.dispose();

    // 4. Companion Stalks (Structure knob: stalkCount)
    if (L.hasSecondStalk) {
        const sec1H = L.stalkH * 0.64;
        const sec1Tip = [-0.34 * S, rootY + sec1H * 0.86, 0.22 * S];
        const sec1Pts = [
            [-0.18 * S, rootY - 0.04 * S, -0.08 * S],
            [-0.28 * S, rootY + sec1H * 0.38, -0.04 * S],
            [-0.36 * S, rootY + sec1H * 0.78, 0.08 * S],
            [sec1Tip[0], sec1Tip[1] + 0.06 * S, sec1Tip[2]],
            [sec1Tip[0], sec1Tip[1], sec1Tip[2]]
        ];
        const sec1Stalk = markNamedPart(makeMesh('lure_stalk_sec_1', makeTaperedTube(sec1Pts, [0.082 * S, 0.056 * S, 0.036 * S, 0.024 * S, 0.028 * S], 18, 8, { capEnds: true }), matStalk));
        animGroup.add(sec1Stalk);

        const cap1 = makeMesh('lure_sec_1_calyx', makeLatheProfile([[0, 0.032 * S], [0.055 * S, 0.012 * S], [0.072 * S, -0.022 * S], [0, -0.026 * S]], 12), matTendril);
        cap1.position.set(sec1Tip[0], sec1Tip[1] - 0.01 * S, sec1Tip[2]);
        const bulb1 = makeMesh('lure_sec_1_bell', makeLatheProfile([[0, 0.095 * S], [0.068 * S, 0.055 * S], [0.082 * S, -0.01 * S], [0.044 * S, -0.078 * S], [0, -0.095 * S]], 14), matBulbGlass, false);
        bulb1.position.set(sec1Tip[0], sec1Tip[1] - 0.105 * S, sec1Tip[2]);
        const core1 = makeMesh('lure_sec_1_core', makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 1.2 }), matLureCore, false);
        core1.position.set(sec1Tip[0], sec1Tip[1] - 0.105 * S, sec1Tip[2]);
        animGroup.add(cap1, bulb1, core1);
    }

    if (L.hasThirdStalk) {
        const sec2H = L.stalkH * 0.48;
        const sec2Tip = [0.34 * S, rootY + sec2H * 0.85, -0.26 * S];
        const sec2Pts = [
            [0.18 * S, rootY - 0.04 * S, -0.14 * S],
            [0.27 * S, rootY + sec2H * 0.44, -0.22 * S],
            [0.33 * S, rootY + sec2H * 0.82, -0.25 * S],
            [sec2Tip[0], sec2Tip[1], sec2Tip[2]]
        ];
        const sec2Stalk = markNamedPart(makeMesh('lure_stalk_sec_2', makeTaperedTube(sec2Pts, [0.068 * S, 0.046 * S, 0.028 * S, 0.024 * S], 14, 8, { capEnds: true }), matStalk));
        animGroup.add(sec2Stalk);

        const cap2 = makeMesh('lure_sec_2_calyx', makeLatheProfile([[0, 0.026 * S], [0.048 * S, 0.008 * S], [0.060 * S, -0.018 * S], [0, -0.020 * S]], 12), matTendril);
        cap2.position.set(sec2Tip[0], sec2Tip[1] - 0.008 * S, sec2Tip[2]);
        const core2 = makeMesh('lure_sec_2_bud', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 1.25 }), matLureCore, false);
        core2.position.set(sec2Tip[0], sec2Tip[1] - 0.055 * S, sec2Tip[2]);
        animGroup.add(cap2, core2);
    }

    // 5. Coral Frills, Collar Petals & Tide-Pool Polyps (Structure knob: hasCoralFrills)
    if (L.hasCoralFrills) {
        const petalGeo = makeCurvedPatch(0.18 * S, 0.24 * S, 0.022 * S, 0.28, 0.18, { segX: 6, segY: 6, oval: 0.85 });
        for (let pi = 0; pi < 3; pi++) {
            const ang = (pi / 3) * Math.PI * 2 + 0.55;
            const petal = makeMesh(`stalk_collar_petal_${pi + 1}`, petalGeo, matFrill);
            petal.position.set(Math.cos(ang) * 0.12 * S, rootY + 0.10 * S, -0.06 * S + Math.sin(ang) * 0.12 * S);
            petal.rotation.set(0.45, -ang + Math.PI * 0.5, 0);
            animGroup.add(petal);
        }
        petalGeo.dispose();

        // Asymmetric sculpted sea-fan crest on +X/-Z flank
        const fanPts = [
            [-0.04 * S, 0],
            [-0.14 * S, 0.14 * S],
            [-0.18 * S, 0.30 * S],
            [-0.08 * S, 0.42 * S],
            [0.04 * S, 0.44 * S],
            [0.16 * S, 0.34 * S],
            [0.15 * S, 0.16 * S],
            [0.05 * S, 0]
        ];
        const seaFan = markNamedPart(makeMesh(
            'reef_sea_fan',
            makeBeveledExtrude(fanPts, 0.032 * S, 0.012 * S, { cornerRadius: 0.03 * S }),
            matFrill
        ));
        seaFan.position.set(0.28 * S, 0.16 * S, -0.02 * S);
        seaFan.rotation.set(-0.14, 0.62, -0.22);
        animGroup.add(seaFan);

        // Pair of glowing tide-pool anemone polyps
        const polypCupGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.038 * S, 0.06 * S], [0.052 * S, 0.11 * S], [0.028 * S, 0.11 * S], [0, 0.08 * S]
        ], 10);
        const polypTipGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.05 });
        for (const [ai, ax, ay, az] of [[1, 0.06 * S, 0.17 * S, 0.25 * S], [2, 0.15 * S, 0.15 * S, 0.20 * S]]) {
            const cup = makeMesh(`reef_polyp_cup_${ai}`, polypCupGeo, matFrill);
            cup.position.set(ax, ay, az);
            cup.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
            const tip = makeMesh(`reef_polyp_glow_${ai}`, polypTipGeo, matLureCore, false);
            tip.position.set(ax, ay + 0.105 * S, az);
            animGroup.add(cup, tip);
        }
        polypCupGeo.dispose();
        polypTipGeo.dispose();
    }

    // 6. Tertiary Reef Details: Sunken Ammonite Shell & Glowing Micro-Spore Nodes (All 4 Views)
    const spiralPts = [];
    const spiralRadii = [];
    for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const ang = t * Math.PI * 3.1;
        const rSp = (0.014 + t * 0.068) * S;
        spiralPts.push([Math.cos(ang) * rSp, Math.sin(ang) * rSp, t * 0.014 * S]);
        spiralRadii.push((0.008 + t * 0.024) * S);
    }
    const ammonite = markNamedPart(makeMesh('reef_ammonite_shell', makeTaperedTube(spiralPts, spiralRadii, 16, 8, { capEnds: true }), matShell));
    ammonite.position.set(0.24 * S, 0.19 * S, 0.16 * S);
    ammonite.rotation.set(-0.55, 0.42, 0.24);
    animGroup.add(ammonite);

    const sporeRingGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, 0.026 * S], [0, 0.026 * S]], 8);
    const sporeOrbGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
    const sporeCoords = [
        [-0.28 * S, 0.17 * S, -0.14 * S],
        [0.08 * S, 0.21 * S, -0.24 * S],
        [-0.14 * S, 0.24 * S, -0.20 * S],
        [0.24 * S, 0.20 * S, -0.18 * S]
    ];
    for (const [si, sp] of sporeCoords.entries()) {
        const sCup = makeMesh(`reef_spore_cup_${si + 1}`, sporeRingGeo, matTendril);
        sCup.position.set(sp[0], sp[1], sp[2]);
        const sOrb = makeMesh(`reef_spore_glow_${si + 1}`, sporeOrbGeo, matLureCore, false);
        sOrb.position.set(sp[0], sp[1] + 0.026 * S, sp[2]);
        animGroup.add(sCup, sOrb);
    }
    sporeRingGeo.dispose();
    sporeOrbGeo.dispose();

    // 7. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.02 * S, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.lureX, tipY + 0.06 * S, L.lureZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('lure_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(reefMesh, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(stalkMesh, { name: 'col_lure_stalk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}