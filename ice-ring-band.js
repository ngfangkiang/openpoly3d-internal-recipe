// Asset: ice_ring_band | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted glacial signet band on a matte slate-velvet cradle with faceted ice crystal core & orbiting frost halo.
export const meta = {
    id: 'ice_ring_band',
    name: 'Ice Ring Band',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_relic'],
    sceneTags: ['ring', 'ice', 'frost', 'band', 'jewelry', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        hasFrostCrown: { type: 'boolean', group: 'structure', default: true },
        hasFrostHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Signet',
            values: { rarity: 'epic', accentColor: '', bandThickness: 1.0, hasFrostCrown: true, hasFrostHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sleek Frost Band',
            values: { rarity: 'rare', accentColor: '', bandThickness: 0.8, hasFrostCrown: false, hasFrostHalo: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Sovereign Winter Crown',
            values: { rarity: 'legendary', accentColor: '', bandThickness: 1.25, hasFrostCrown: true, hasFrostHalo: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Aurora Night Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', bandThickness: 1.05, hasFrostCrown: true, hasFrostHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pure Crystal Halo Ring',
            values: { rarity: 'legendary', accentColor: '#7CE8FF', bandThickness: 0.9, hasFrostCrown: false, hasFrostHalo: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['frost_crystal_amulet', 'glacial_mana_potion', 'winter_rune_bracelet', 'frozen_relic_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandThickness = clamp(options.bandThickness, 0.8, 1.3, 1.0);
    const hasFrostCrown = options.hasFrostCrown !== undefined ? Boolean(options.hasFrostCrown) : true;
    const hasFrostHalo = options.hasFrostHalo !== undefined ? Boolean(options.hasFrostHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandThickness, hasFrostCrown, hasFrostHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { metal: '#B8C9DC', trim: '#53687E', hardware: '#D2E2F2', ice: '#38B6FF', velvet: '#1F3047', stone: '#4F5B6B' },
        epic: { metal: '#CFE0F0', trim: '#465B75', hardware: '#DCE9F7', ice: '#00D9FF', velvet: '#1B2840', stone: '#465162' },
        legendary: { metal: '#DCE8F5', trim: '#4D5C78', hardware: '#E4C16F', ice: '#5CE6FF', velvet: '#242342', stone: '#4A5264' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const iceHex = resolveHex(accentColor, pal.ice);

    const rOuterBase = 0.118 * S;
    const radialThick = 0.028 * S * bandThickness;
    const plinthH = 0.052 * S;
    const velvetH = 0.016 * S;
    const L = strictLayout({
        S,
        bt: bandThickness,
        plinthW: 0.215 * S,
        plinthH,
        plinthD: 0.150 * S,
        velvetH,
        rOuter: rOuterBase,
        rInner: rOuterBase - radialThick,
        bandDepth: 0.056 * S * (0.88 + 0.12 * bandThickness),
        ringCenterY: plinthH + velvetH + rOuterBase - 0.015 * S,
        bezelH: 0.044 * S,
        rBezel: 0.044 * S * (0.92 + 0.08 * bandThickness),
        rCrystal: 0.036 * S * (0.92 + 0.08 * bandThickness),
        crystalH: 0.098 * S,
        rHalo: rOuterBase + 0.078 * S,
        hasFrostCrown,
        hasFrostHalo
    });

    const matStone = makeMat('mat_ring_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_ring_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_ring_band_metal', 'primary_surface', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_ring_inner_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78
    });
    const matHardware = makeMat('mat_ring_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIceCore = makeMat('mat_ring_ice_core', 'emissive_core', {
        color: iceHex, roughness: 0.12, metalness: 0.08,
        emissive: iceHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: iceHex, dayEmissiveIntensity: 0.38,
        nightEmissive: iceHex, nightEmissiveIntensity: 1.45, nightUseAccent: true,
        aoAxis: 'radial_y'
    });
    const matIceGlass = makeMat('mat_ring_ice_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });

    const matRuneDecal = makeCanvasDecal('mat_ring_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#18263A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8E8FF';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#6CE6FF';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(a) * r * 0.66;
            const y1 = cy + Math.sin(a) * r * 0.66;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            const bx = cx + Math.cos(a) * r * 0.42;
            const by = cy + Math.sin(a) * r * 0.42;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * r * 0.18, by + Math.sin(ba) * r * 0.18);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#E8FAFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25,
        dayEmissive: iceHex, dayEmissiveIntensity: 0.22,
        nightEmissive: iceHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.ice);
        if (matByName.mat_ring_band_metal) matByName.mat_ring_band_metal.color.set(p.metal);
        if (matByName.mat_ring_inner_trim) matByName.mat_ring_inner_trim.color.set(p.trim);
        if (matByName.mat_ring_hardware) matByName.mat_ring_hardware.color.set(p.hardware);
        if (matByName.mat_ring_velvet) matByName.mat_ring_velvet.color.set(p.velvet);
        if (matByName.mat_ring_plinth_stone) matByName.mat_ring_plinth_stone.color.set(p.stone);
        if (matByName.mat_ring_ice_core) {
            matByName.mat_ring_ice_core.color.set(g);
            setDayEmissive(matByName.mat_ring_ice_core, g, 0.38);
            setNightEmissive(matByName.mat_ring_ice_core, g, 1.45);
        }
        if (matByName.mat_ring_rune_decal) {
            setDayEmissive(matByName.mat_ring_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_ring_rune_decal, g, 1.05);
        }
    });

    const makeRingContour = (radius, segs, topBulge = 0) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const s = Math.sin(a);
            const bulge = s > 0 ? topBulge * Math.pow(s, 2.2) : 0;
            pts.push([Math.cos(a) * (radius + bulge * 0.45), Math.sin(a) * (radius + bulge)]);
        }
        return pts;
    };

    const makeLoop3D = (radius, segs, zOff, topBulge = 0) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const s = Math.sin(a);
            const bulge = s > 0 ? topBulge * Math.pow(s, 2.2) : 0;
            pts.push([Math.cos(a) * (radius + bulge * 0.45), L.ringCenterY + Math.sin(a) * (radius + bulge), zOff]);
        }
        return pts;
    };

    // 1. Matte Slate & Velvet Display Cradle Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.35, 0.92));
    const plinthMesh = markNamedPart(makeMesh('ring_stand_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const velvetGeo = makeRoundedBox(L.plinthW - 0.032 * S, L.velvetH + 0.012 * S, L.plinthD - 0.032 * S, 0.008 * S, 2, 2.4);
    const velvetMesh = markNamedPart(makeMesh('ring_stand_velvet', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.plinthH + L.velvetH * 0.5 - 0.004 * S, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, 0.016 * S, 0.004 * S, 2, 2.4));
        const clasp = makeMesh(`ring_stand_clasp_${tag}`, claspGeo, matHardware);
        clasp.position.set(0, L.plinthH + L.velvetH * 0.72, sgn * (L.bandDepth * 0.5 + 0.006 * S));
        animGroup.add(clasp);
        claspGeo.dispose();
    }

    mountSurfaceDecal('ring_plinth_rune_decal', plinthMesh, matRuneDecal, [L.plinthH * 0.70, L.plinthH * 0.70], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Primary Sculpted Frost-Metal Ring Shank & Comfort-Fit Inner Liner
    const topBulge = 0.014 * S * L.bt;
    const shankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeRingContour(L.rOuter, 32, topBulge),
        L.bandDepth,
        0.006 * S,
        { axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [makeRingContour(L.rInner, 28, 0)] }
    ));
    const shankMesh = markNamedPart(makeMesh('ring_band_shank', shankGeo, matMetal));
    shankMesh.position.set(0, L.ringCenterY, 0);
    animGroup.add(shankMesh);
    shankGeo.dispose();

    const linerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeRingContour(L.rInner + 0.007 * S, 28, 0),
        L.bandDepth + 0.012 * S,
        0.003 * S,
        { axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [makeRingContour(L.rInner - 0.005 * S, 26, 0)] }
    ));
    const linerMesh = markNamedPart(makeMesh('ring_inner_liner', linerGeo, matTrim));
    linerMesh.position.set(0, L.ringCenterY, 0);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    // 3. Outer Frost Rim Guard Rails & Glowing Glacial Rune Channel
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            makeLoop3D(L.rOuter - 0.002 * S, 32, sgn * (L.bandDepth * 0.5 + 0.0015 * S), topBulge),
            0.0065 * S, 32, 8, { closed: true, profile: 'round' }
        ));
        animGroup.add(makeMesh(`ring_rim_${tag}`, rimGeo, matHardware));
        rimGeo.dispose();
    }

    const channelGeo = makeTaperedTube(
        makeLoop3D(L.rOuter + 0.0025 * S, 32, 0, topBulge),
        0.0085 * S, 32, 8, { closed: true, profile: 'ribbon', aspect: 1.8, normalHint: [0, 0, 1] }
    );
    animGroup.add(markNamedPart(makeMesh('ring_frost_channel', channelGeo, matIceCore, false)));
    channelGeo.dispose();

    const studGeo = new THREE.OctahedronGeometry(0.0085 * S, 0);
    const studAngles = [-0.82, -0.34, 0.14, Math.PI - 0.14, Math.PI + 0.34, Math.PI + 0.82];
    for (let i = 0; i < studAngles.length; i++) {
        const a = studAngles[i];
        const rStudPos = L.rOuter + 0.005 * S;
        const stud = makeMesh(`ring_band_stud_${i + 1}`, studGeo, matHardware);
        stud.position.set(Math.cos(a) * rStudPos, L.ringCenterY + Math.sin(a) * rStudPos, 0);
        stud.rotation.set(0, 0, a);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 4. Sculpted Crown Bezel, 4 Claw Prongs & Faceted Glacial Crystal Core (core_pivot)
    const crownBaseY = L.ringCenterY + L.rOuter + topBulge - 0.008 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBezel * 0.72, 0], [L.rBezel * 1.05, L.bezelH * 0.55],
        [L.rBezel * 0.94, L.bezelH], [L.rBezel * 0.62, L.bezelH],
        [L.rBezel * 0.52, L.bezelH * 0.36], [0, L.bezelH * 0.36]
    ], 12));
    const bezelMesh = markNamedPart(makeMesh('ring_crown_bezel', bezelGeo, matHardware));
    bezelMesh.position.set(0, crownBaseY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const prongPts = [
            [c * L.rBezel * 0.82, crownBaseY + L.bezelH * 0.25, s * L.rBezel * 0.82],
            [c * (L.rCrystal * 1.18), crownBaseY + L.bezelH + L.crystalH * 0.38, s * (L.rCrystal * 1.18)],
            [c * (L.rCrystal * 0.88), crownBaseY + L.bezelH + L.crystalH * 0.64, s * (L.rCrystal * 0.88)]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.008 * S, 0.0065 * S, 0.0038 * S], 8, 6));
        animGroup.add(makeMesh(`ring_crown_prong_${i + 1}`, prongGeo, matHardware));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, crownBaseY + L.bezelH * 0.42, 0], {
        role: 'energy_core',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { bobAmpMeters: 0.006 * S, bobHz: 0.85 }
    });

    const coreRaw = makeLatheProfile([
        [0, 0], [L.rCrystal * 0.62, L.crystalH * 0.20], [L.rCrystal * 0.90, L.crystalH * 0.56],
        [L.rCrystal * 0.46, L.crystalH * 0.84], [0, L.crystalH]
    ], 6);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(coreRaw));
    corePivot.add(markNamedPart(makeMesh('ring_ice_crystal_core', coreGeo, matIceCore, false)));
    coreGeo.dispose();

    const shellRaw = makeLatheProfile([
        [0, -0.004 * S], [L.rCrystal * 0.78, L.crystalH * 0.22], [L.rCrystal * 1.14, L.crystalH * 0.58],
        [L.rCrystal * 0.58, L.crystalH * 0.88], [0, L.crystalH * 1.12]
    ], 6);
    const shellGeo = bakeConvexEdgeHighlight(makeFaceted(shellRaw));
    corePivot.add(markNamedPart(makeMesh('ring_ice_crystal_shell', shellGeo, matIceGlass, false)));
    shellGeo.dispose();

    // 5. Structure Knob A: Flanking Frost Crystal Shards, Shoulder Gems & Dual-Sided Crest Filigree
    if (L.hasFrostCrown) {
        const shardSpecs = [
            ['l_1', 1, 0.46, 0.068 * S, 0.015 * S, 0.012 * S],
            ['l_2', 1, 0.80, 0.048 * S, 0.012 * S, -0.010 * S],
            ['r_1', -1, 0.50, 0.064 * S, 0.014 * S, -0.011 * S],
            ['r_2', -1, 0.84, 0.044 * S, 0.011 * S, 0.012 * S]
        ];
        for (const [tag, sgn, angOff, len, rBase, zOff] of shardSpecs) {
            const ang = Math.PI * 0.5 + sgn * angOff;
            const rawShard = makeLatheProfile([
                [0, 0], [rBase, len * 0.28], [rBase * 0.58, len * 0.72], [0, len]
            ], 5);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard));
            const shard = makeMesh(`ring_frost_shard_${tag}`, shardGeo, matIceCore, false);
            const rAnchor = L.rOuter + topBulge * 0.45 - 0.008 * S;
            shard.position.set(Math.cos(ang) * rAnchor, L.ringCenterY + Math.sin(ang) * rAnchor, zOff);
            shard.rotation.set((rand() - 0.5) * 0.14, 0, ang - Math.PI * 0.5);
            animGroup.add(shard);
            shardGeo.dispose();
        }

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const ang = Math.PI * 0.5 + sgn * 0.64;
            const rAnchor = L.rOuter + 0.002 * S;
            const bx = Math.cos(ang) * rAnchor;
            const by = L.ringCenterY + Math.sin(ang) * rAnchor;

            const sBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.018 * S, 0], [0.020 * S, 0.014 * S], [0.013 * S, 0.014 * S], [0, 0.006 * S]
            ], 10));
            const sBezel = makeMesh(`ring_shoulder_bezel_${side}`, sBezelGeo, matHardware);
            sBezel.position.set(bx, by, 0);
            sBezel.rotation.set(0, 0, ang - Math.PI * 0.5);
            animGroup.add(sBezel);
            sBezelGeo.dispose();

            const sGemRaw = makeLatheProfile([
                [0, 0.005 * S], [0.013 * S, 0.014 * S], [0, 0.028 * S]
            ], 6);
            const sGemGeo = bakeConvexEdgeHighlight(makeFaceted(sGemRaw));
            const sGem = makeMesh(`ring_shoulder_gem_${side}`, sGemGeo, matIceCore, false);
            sGem.position.set(bx, by, 0);
            sGem.rotation.set(0, 0, ang - Math.PI * 0.5);
            animGroup.add(sGem);
            sGemGeo.dispose();
        }

        for (const [tag, sgn] of [['f', 1], ['b', -1]]) {
            const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0.022 * S], [0.022 * S, 0.006 * S], [0.014 * S, -0.016 * S],
                [0, -0.024 * S], [-0.014 * S, -0.016 * S], [-0.022 * S, 0.006 * S]
            ], 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
            const crest = makeMesh(`ring_crest_filigree_${tag}`, crestGeo, matHardware);
            crest.position.set(0, crownBaseY + 0.004 * S, sgn * (L.bandDepth * 0.5 + 0.006 * S));
            animGroup.add(crest);
            crestGeo.dispose();
        }
    }

    // 6. Structure Knob B: Orbiting Frost Aura Ring & Motes (ring_1_pivot)
    if (L.hasFrostHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });

        for (let aIdx = 0; aIdx < 2; aIdx++) {
            const startAng = aIdx * Math.PI + 0.28;
            const arcPts = [];
            for (let k = 0; k <= 10; k++) {
                const t = k / 10;
                const a = startAng + t * (Math.PI - 0.56);
                arcPts.push([Math.cos(a) * L.rHalo, Math.sin(t * Math.PI) * 0.018 * S * (aIdx === 0 ? 1 : -1), Math.sin(a) * L.rHalo]);
            }
            const arcGeo = makeTaperedTube(arcPts, [0.002 * S, 0.006 * S, 0.002 * S], 12, 6, { profile: 'ribbon', aspect: 1.5 });
            const arcMesh = makeMesh(`frost_orbit_arc_${aIdx + 1}`, arcGeo, matIceGlass, false);
            arcMesh.userData.allowFloat = true;
            ring1Pivot.add(arcMesh);
            arcGeo.dispose();
        }

        const moteRaw = makeLatheProfile([
            [0, -0.018 * S], [0.011 * S, 0], [0, 0.018 * S]
        ], 4);
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(moteRaw));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5) * Math.PI;
            const mote = makeMesh(`frost_orbit_mote_${i + 1}`, moteGeo, matIceCore, false);
            mote.position.set(Math.cos(a) * L.rHalo, (i % 2 === 0 ? 0.014 : -0.014) * S, Math.sin(a) * L.rHalo);
            mote.rotation.set(0.25, a, 0.15);
            mote.userData.allowFloat = true;
            ring1Pivot.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([plinthMesh, shankMesh, bezelMesh], {
        name: 'col_ice_ring_main', type: 'box', parentNode: animGroup, layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}