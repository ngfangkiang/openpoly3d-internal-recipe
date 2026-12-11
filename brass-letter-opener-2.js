// Asset: brass_letter_opener | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'brass_letter_opener',
    name: 'Brass Letter Opener',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'desk_tool', 'detective_clue'],
    sceneTags: ['letter_opener', 'stationery', 'desk', 'detective', 'mystery', 'vintage', 'brass', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_brass', options: ['heritage_brass', 'sterling_ebony', 'ivory_gilded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.32, step: 0.03 },
        hasDeskStand: { type: 'boolean', group: 'structure', default: true },
        hasSealedEnvelope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Brass Desk Set', values: { colorway: 'heritage_brass', accentColor: '', bladeLength: 0.26, hasDeskStand: true, hasSealedEnvelope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Sterling Opener', values: { colorway: 'sterling_ebony', accentColor: '', bladeLength: 0.20, hasDeskStand: false, hasSealedEnvelope: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ivory Executive Set', values: { colorway: 'ivory_gilded', accentColor: '', bladeLength: 0.32, hasDeskStand: true, hasSealedEnvelope: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Study Lamp Amber Glint', values: { colorway: 'heritage_brass', accentColor: '#FF9E2C', bladeLength: 0.26, hasDeskStand: true, hasSealedEnvelope: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Evidence Envelope & Blade', values: { colorway: 'sterling_ebony', accentColor: '#2F81F7', bladeLength: 0.29, hasDeskStand: false, hasSealedEnvelope: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vintage_magnifying_glass', 'brass_wax_seal_stamp', 'leather_case_dossier', 'desk_fountain_pen_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeDiamondBlade, makeFaceted, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_brass', 'sterling_ebony', 'ivory_gilded'], 'heritage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.20, 0.32, 0.26);
    const hasDeskStand = options.hasDeskStand !== undefined ? Boolean(options.hasDeskStand) : true;
    const hasSealedEnvelope = options.hasSealedEnvelope !== undefined ? Boolean(options.hasSealedEnvelope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, hasDeskStand, hasSealedEnvelope, nightMode, scale: S });

    const PALETTES = {
        heritage_brass: {
            blade: '#C8D2DC', brass: '#D4A24C', handle: '#6E4726', stand: '#5A3A22',
            velvet: '#2E5B44', wax: '#B8323F', gem: '#FF9E2C', plaqueBg: '#1C1612'
        },
        sterling_ebony: {
            blade: '#DCE4EC', brass: '#A6B2C0', handle: '#2B2F38', stand: '#3A414A',
            velvet: '#2B3E66', wax: '#8E2846', gem: '#2F81F7', plaqueBg: '#141922'
        },
        ivory_gilded: {
            blade: '#D4DCE4', brass: '#E2B656', handle: '#EFE4D2', stand: '#7A4E2C',
            velvet: '#7A2838', wax: '#C93B4B', gem: '#E84D6A', plaqueBg: '#231814'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_brass;
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const bladeLen = bladeLength * S;
    const handleLen = 0.135 * S;
    const bolsterLen = 0.032 * S;
    const totalLen = bladeLen + handleLen + bolsterLen;
    const footH = 0.008 * S;
    const standH = 0.032 * S;
    const cradleH = 0.068 * S;
    const envH = 0.012 * S;
    const rPommel = 0.022 * S;
    const openerY = hasDeskStand
        ? (footH + standH + cradleH)
        : (hasSealedEnvelope ? (envH + rPommel * 0.90) : rPommel);
    const openerZ = hasDeskStand ? -0.042 * S : 0;

    const L = strictLayout({
        S,
        bladeLen,
        handleLen,
        bolsterLen,
        totalLen,
        bolsterX: -totalLen * 0.5 + handleLen + bolsterLen * 0.5,
        rHandleMax: 0.019 * S,
        rHandleNeck: 0.012 * S,
        rPommel,
        bladeW: 0.034 * S,
        bladeThick: 0.012 * S,
        footH,
        standW: totalLen + 0.055 * S,
        standH,
        standD: 0.195 * S,
        cradleH,
        envW: hasDeskStand ? 0.195 * S : 0.22 * S,
        envD: hasDeskStand ? 0.095 * S : 0.125 * S,
        envH,
        openerY,
        openerZ,
        hasDeskStand: hasDeskStand ? 1 : 0,
        hasSealedEnvelope: hasSealedEnvelope ? 1 : 0
    });

    const matBlade = makeMat('mat_opener_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_opener_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHandle = makeMat('mat_opener_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matStandWood = makeMat('mat_stand_wood', 'primary_surface', {
        color: pal.stand, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_envelope_paper', 'organic_skin', {
        color: '#F4EBDC', roughness: 0.84, metalness: 0.0
    });
    const matWax = makeMat('mat_envelope_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.34, metalness: 0.04
    });
    const matGem = makeMat('mat_pommel_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_brass;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_opener_blade) matByName.mat_opener_blade.color.set(p.blade);
        if (matByName.mat_opener_brass) matByName.mat_opener_brass.color.set(p.brass);
        if (matByName.mat_opener_handle) matByName.mat_opener_handle.color.set(p.handle);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.stand);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_envelope_wax) matByName.mat_envelope_wax.color.set(p.wax);
        if (matByName.mat_pommel_gem) {
            matByName.mat_pommel_gem.color.set(g);
            setDayEmissive(matByName.mat_pommel_gem, g, 0.28);
            setNightEmissive(matByName.mat_pommel_gem, g, 1.35);
        }
    });

    const openerGroup = makeGroup('letter_opener_assembly');
    openerGroup.position.set(0, L.openerY, L.openerZ);
    animGroup.add(openerGroup);

    const evalHandleR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.handleLen));
        const swell = Math.sin(u * Math.PI);
        return L.rHandleNeck + (L.rHandleMax - L.rHandleNeck) * (0.28 + 0.72 * Math.pow(swell, 0.85));
    };

    const handlePts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * L.handleLen;
        handlePts.push([evalHandleR(y), y]);
    }
    handlePts.push([0, L.handleLen]);
    const handleGeo = makeLatheProfile(handlePts, 16);
    const handleMesh = markNamedPart(makeMesh('opener_handle_grip', handleGeo, matHandle));
    handleMesh.rotation.z = Math.PI * 0.5;
    handleMesh.position.set(L.bolsterX - L.bolsterLen * 0.35, 0, 0);
    openerGroup.add(handleMesh);
    handleGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(evalHandleR, L.handleLen * 0.16, L.handleLen * 0.84, {
        turns: 3.5, samples: 44, thickness: 0.0028 * S, width: 0.0046 * S, embed: 0.0012 * S, profile: 'strap'
    });
    const wrapMesh = markNamedPart(makeMesh('opener_handle_wrap', wrapGeo, matBrass));
    wrapMesh.rotation.z = Math.PI * 0.5;
    wrapMesh.position.copy(handleMesh.position);
    openerGroup.add(wrapMesh);
    wrapGeo.dispose();

    const ferruleFrontGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHandleNeck * 1.24, 0], [L.rHandleNeck * 1.30, 0.009 * S],
        [L.rHandleNeck * 1.18, 0.018 * S], [0, 0.018 * S]
    ], 14));
    const ferruleFront = makeMesh('opener_ferrule_front', ferruleFrontGeo, matBrass);
    ferruleFront.rotation.z = Math.PI * 0.5;
    ferruleFront.position.set(L.bolsterX - L.bolsterLen * 0.32, 0, 0);
    openerGroup.add(ferruleFront);
    ferruleFrontGeo.dispose();

    const ferruleRearGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHandleNeck * 1.16, 0], [L.rHandleNeck * 1.32, 0.008 * S],
        [L.rHandleNeck * 1.24, 0.017 * S], [0, 0.017 * S]
    ], 14));
    const ferruleRear = makeMesh('opener_ferrule_rear', ferruleRearGeo, matBrass);
    ferruleRear.rotation.z = Math.PI * 0.5;
    ferruleRear.position.set(L.bolsterX - L.bolsterLen * 0.35 - L.handleLen + 0.012 * S, 0, 0);
    openerGroup.add(ferruleRear);
    ferruleRearGeo.dispose();

    const pommelX = L.bolsterX - L.bolsterLen * 0.35 - L.handleLen;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHandleNeck * 1.18, 0], [L.rPommel, 0.012 * S],
        [L.rPommel * 0.92, 0.024 * S], [L.rPommel * 0.58, 0.032 * S], [0, 0.032 * S]
    ], 16));
    const pommelCap = markNamedPart(makeMesh('opener_pommel_cap', pommelGeo, matBrass));
    pommelCap.rotation.z = Math.PI * 0.5;
    pommelCap.position.set(pommelX + 0.004 * S, 0, 0);
    openerGroup.add(pommelCap);
    pommelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', openerGroup, [pommelX - 0.030 * S, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const gemMesh = markNamedPart(makeMesh('opener_pommel_gem', gemGeo, matGem, false));
    gemMesh.scale.set(1.15, 0.92, 0.92);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const prongGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`opener_pommel_prong_${i + 1}`, prongGeo, matBrass);
        prong.position.set(pommelX - 0.024 * S, Math.cos(a) * 0.0115 * S, Math.sin(a) * 0.0115 * S);
        openerGroup.add(prong);
    }
    prongGeo.dispose();

    const guardW = L.bladeW * 1.78;
    const guardPts = [
        [-L.bolsterLen * 0.48, -guardW * 0.28],
        [-L.bolsterLen * 0.20, -guardW * 0.50],
        [L.bolsterLen * 0.24, -guardW * 0.44],
        [L.bolsterLen * 0.50, -guardW * 0.24],
        [L.bolsterLen * 0.50, guardW * 0.24],
        [L.bolsterLen * 0.24, guardW * 0.44],
        [-L.bolsterLen * 0.20, guardW * 0.50],
        [-L.bolsterLen * 0.48, guardW * 0.28]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.018 * S, 0.0038 * S, {
        axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const guardMesh = markNamedPart(makeMesh('opener_bolster_guard', guardGeo, matBrass));
    guardMesh.position.set(L.bolsterX, 0, 0);
    openerGroup.add(guardMesh);
    guardGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterLen * 0.72, 0.024 * S, L.bladeW * 0.92, 0.006 * S, 2, 2.4));
    const bossMesh = makeMesh('opener_bolster_boss', bossGeo, matBrass);
    bossMesh.position.set(L.bolsterX, 0, 0);
    openerGroup.add(bossMesh);
    bossGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`opener_bolster_rivet_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(L.bolsterX, sy * 0.0105 * S, sz * (guardW * 0.34));
            openerGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bladeThick * 1.45, L.bladeW * 0.98, 0.004 * S, 2, 2.4));
    const ricassoMesh = makeMesh('opener_ricasso_collar', ricassoGeo, matBrass);
    ricassoMesh.position.set(L.bolsterX + L.bolsterLen * 0.55, 0, 0);
    openerGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(L.bladeLen, L.bladeW * 0.78, L.bladeW, L.bladeThick, 0.30),
        0.15
    );
    const bladeMesh = markNamedPart(makeMesh('opener_blade_main', bladeGeo, matBlade));
    bladeMesh.rotation.z = -Math.PI * 0.5;
    bladeMesh.position.set(L.bolsterX + L.bolsterLen * 0.42, 0, 0);
    openerGroup.add(bladeMesh);
    bladeGeo.dispose();

    const fullerLen = L.bladeLen * 0.50;
    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(fullerLen, L.bladeThick + 0.0032 * S, 0.0056 * S, 0.0018 * S, 2, 2.4));
    const fullerMesh = markNamedPart(makeMesh('opener_blade_fuller', fullerGeo, matBrass));
    fullerMesh.position.set(L.bolsterX + L.bolsterLen * 0.42 + fullerLen * 0.5 + 0.016 * S, 0, 0);
    openerGroup.add(fullerMesh);
    fullerGeo.dispose();

    if (hasDeskStand) {
        const plinthGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.010 * S, 3, 2.4, 0.94);
        const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matStandWood));
        plinthMesh.position.set(0, L.footH + L.standH * 0.5 - 0.002 * S, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.018 * S, L.footH * 0.55], [0.015 * S, L.footH], [0, L.footH]
        ], 12));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.standW * 0.40), 0, sz * (L.standD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const velvetGeo = makeRoundedBox(L.standW * 0.86, 0.008 * S, L.standD * 0.78, 0.0035 * S, 2, 2.4);
        const velvetMesh = markNamedPart(makeMesh('stand_velvet_pad', velvetGeo, matVelvet));
        velvetMesh.position.set(0, L.footH + L.standH + 0.001 * S, 0);
        animGroup.add(velvetMesh);
        velvetGeo.dispose();

        const cradleTopBaseY = L.footH + L.standH + 0.003 * S;
        const cradleSpecs = [
            { tag: 'l', x: L.bolsterX - L.bolsterLen * 0.35 - L.handleLen * 0.50, rSeat: L.rHandleMax + 0.003 * S },
            { tag: 'r', x: L.bolsterX + L.bolsterLen * 0.42 + L.bladeLen * 0.38, rSeat: L.bladeW * 0.52 }
        ];
        for (const c of cradleSpecs) {
            const seatBotY = L.openerY - (c.tag === 'l' ? L.rHandleMax : L.bladeThick * 0.55) - 0.003 * S;
            const stemH = Math.max(0.018 * S, seatBotY - cradleTopBaseY);
            const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.016 * S, 0], [0.015 * S, 0.006 * S], [0.009 * S, 0.012 * S],
                [0.007 * S, stemH * 0.55], [0.010 * S, stemH], [0, stemH]
            ], 14));
            const stemMesh = markNamedPart(makeMesh(`stand_cradle_stem_${c.tag}`, stemGeo, matBrass));
            stemMesh.position.set(c.x, cradleTopBaseY, L.openerZ);
            animGroup.add(stemMesh);
            stemGeo.dispose();

            const yokePts = [];
            for (let k = 0; k <= 8; k++) {
                const a = -Math.PI * 0.46 + (k / 8) * Math.PI * 0.92;
                yokePts.push([c.x, L.openerY - Math.cos(a) * (c.tag === 'l' ? L.rHandleMax + 0.003 * S : L.bladeThick * 0.55 + 0.004 * S), L.openerZ + Math.sin(a) * c.rSeat]);
            }
            const yokeGeo = makeTaperedTube(yokePts, 0.0052 * S, 12, 8, { profile: 'round', capEnds: true });
            const yokeMesh = markNamedPart(makeMesh(`stand_cradle_yoke_${c.tag}`, yokeGeo, matBrass));
            animGroup.add(yokeMesh);
            yokeGeo.dispose();
        }

        const plaqueBezel = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.005 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.plaqueBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = pal.brass;
            ctx2d.font = 'bold 44px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NO. 42 · EST. 1894', w * 0.5, h * 0.52, w - 64);
        }, { width: 512, height: 96, roughness: 0.34, metalness: 0.35, transparent: false });
        mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaque, [0.118 * S, 0.016 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    if (hasSealedEnvelope) {
        const envGroup = makeGroup('sealed_envelope_group');
        const envBaseY = hasDeskStand ? (L.footH + L.standH + 0.005 * S) : 0;
        const envZ = hasDeskStand ? 0.034 * S : 0;
        const envYaw = hasDeskStand ? (0.03 + (rand() - 0.5) * 0.04) : -0.14;
        envGroup.position.set(hasDeskStand ? 0.015 * S : 0, envBaseY, envZ);
        envGroup.rotation.y = envYaw;
        animGroup.add(envGroup);

        const envGeo = makeRoundedBox(L.envW, L.envH, L.envD, 0.0028 * S, 2, 2.4);
        const envBody = markNamedPart(makeMesh('envelope_paper_body', envGeo, matPaper));
        envBody.position.set(0, L.envH * 0.5, 0);
        envGroup.add(envBody);
        envGeo.dispose();

        const flapPts = [
            [-L.envW * 0.46, -L.envD * 0.46],
            [L.envW * 0.46, -L.envD * 0.46],
            [0, L.envD * 0.14]
        ];
        const flapGeo = makeBeveledExtrude(flapPts, 0.0024 * S, 0.0008 * S, {
            axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
        });
        const flapMesh = makeMesh('envelope_top_flap', flapGeo, matPaper);
        flapMesh.position.set(0, L.envH + 0.0008 * S, 0);
        envGroup.add(flapMesh);
        flapGeo.dispose();

        const matEnvDecal = makeCanvasDecal('mat_envelope_script_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E5A46';
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(w - 110, 24, 82, 92);
            ctx2d.fillStyle = '#4B3C2E';
            ctx2d.font = 'italic 34px Georgia, serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CONFIDENTIAL', 36, h * 0.72, w - 120);
            ctx2d.fillRect(36, h * 0.84, w * 0.46, 5);
        }, { width: 512, height: 280, roughness: 0.86, metalness: 0.0 });
        mountSurfaceDecal('envelope_script_face', envBody, matEnvDecal, [L.envW * 0.84, L.envD * 0.78], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: envGroup
        });

        const waxGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.020 * S, 0.003 * S], [0.017 * S, 0.006 * S],
            [0.013 * S, 0.0045 * S], [0.011 * S, 0.0065 * S], [0, 0.006 * S]
        ], 14);
        const waxSeal = markNamedPart(makeMesh('envelope_wax_seal', waxGeo, matWax));
        waxSeal.position.set(0, L.envH + 0.0012 * S, L.envD * 0.12);
        envGroup.add(waxSeal);
        waxGeo.dispose();

        const crestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.0028 * S, 8)));
        const crestMesh = makeMesh('envelope_wax_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.envH + 0.0068 * S, L.envD * 0.12);
        envGroup.add(crestMesh);
        crestGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.openerY, L.openerZ], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', openerGroup, [L.bolsterX - L.bolsterLen * 0.35 - L.handleLen * 0.50, 0, 0], [0, 0, -Math.PI * 0.5], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_letter_opener_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}