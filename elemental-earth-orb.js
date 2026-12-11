// Asset: elemental_earth_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Grounded tectonic stone-and-crystal Earth Orb relic with bronze claw plinth,
// faceted emerald/amber crystal clusters, moss ledges, rune decals, and dual orbiting rings.

export const meta = {
    id: 'elemental_earth_orb',
    name: 'Elemental Earth Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'elemental_relic'],
    sceneTags: ['orb', 'earth', 'elemental', 'crystal', 'relic', 'powerup', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'emerald_terra', options: ['emerald_terra', 'amber_quartz', 'obsidian_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadiusRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.18, step: 0.06 },
        hasOrbitingRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Terra Orb',
            values: { tier: 'emerald_terra', accentColor: '', orbRadiusRatio: 1.0, hasOrbitingRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Earth Stone',
            values: { tier: 'emerald_terra', accentColor: '', orbRadiusRatio: 0.82, hasOrbitingRings: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Amber Relic',
            values: { tier: 'amber_quartz', accentColor: '', orbRadiusRatio: 1.18, hasOrbitingRings: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Obsidian Jade',
            values: { tier: 'obsidian_jade', accentColor: '#38F28A', orbRadiusRatio: 1.06, hasOrbitingRings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Sandstone Core',
            values: { tier: 'amber_quartz', accentColor: '#FFB830', orbRadiusRatio: 1.12, hasOrbitingRings: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['elemental_fire_orb', 'elemental_water_orb', 'elemental_wind_orb', 'ancient_rune_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal, makeOffsetGroup,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['emerald_terra', 'amber_quartz', 'obsidian_jade'], 'emerald_terra');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadiusRatio = clamp(options.orbRadiusRatio, 0.82, 1.18, 1.0);
    const hasOrbitingRings = options.hasOrbitingRings !== undefined ? Boolean(options.hasOrbitingRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, orbRadiusRatio, hasOrbitingRings, nightMode, scale: S });

    const rarityMap = { emerald_terra: 'rare', amber_quartz: 'epic', obsidian_jade: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[tier] || 'epic'
    });

    const PALETTES = {
        emerald_terra: {
            stone: '#7A828E',
            stoneDark: '#525964',
            moss: '#56A846',
            brass: '#D4A24C',
            crystal: '#3B8C5A',
            glow: '#46E88C'
        },
        amber_quartz: {
            stone: '#A88E72',
            stoneDark: '#6E5A46',
            moss: '#6F8F45',
            brass: '#DCA848',
            crystal: '#D9822B',
            glow: '#FFAE34'
        },
        obsidian_jade: {
            stone: '#434A54',
            stoneDark: '#2C313A',
            moss: '#2E6F40',
            brass: '#C99B4E',
            crystal: '#20A074',
            glow: '#38F28A'
        }
    };
    const pal = PALETTES[tier] || PALETTES.emerald_terra;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOrbVal = 0.126 * S * orbRadiusRatio;
    const maxBodyOuterRVal = rOrbVal + 0.036 * S;
    const rRing1InVal = maxBodyOuterRVal + 0.030 * S;
    const rRing1OutVal = rRing1InVal + 0.016 * S;
    const rRing2InVal = rRing1OutVal + 0.022 * S;
    const rRing2OutVal = rRing2InVal + 0.014 * S;

    const L = strictLayout({
        S,
        plinthH: 0.118 * S,
        rPlinthBot: 0.148 * S,
        rPlinthTop: 0.116 * S,
        rOrb: rOrbVal,
        rCore: rOrbVal * 0.80,
        coreY: 0.158 * S + rOrbVal,
        maxBodyOuterR: maxBodyOuterRVal,
        rRing1In: rRing1InVal,
        rRing1Out: rRing1OutVal,
        rRing2In: rRing2InVal,
        rRing2Out: rRing2OutVal,
        hasOrbitingRings
    });

    const matStone = makeMat('mat_earth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_earth_slate', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_earth_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.90, metalness: 0.0,
        aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_earth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_earth_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_earth_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matRingStone = makeMat('mat_ring_stone', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03,
        aoAxis: 'radial_y', microKind: 'stone'
    });
    const matRingBrass = makeMat('mat_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56,
        hdrMetalness: 0.90, aoAxis: 'radial_y'
    });

    const matRuneDecal = makeCanvasDecal('mat_earth_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.24);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.closePath();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy + r * 0.16);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.16);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.emerald_terra;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_earth_stone) matByName.mat_earth_stone.color.set(p.stone);
        if (matByName.mat_earth_slate) matByName.mat_earth_slate.color.set(p.stoneDark);
        if (matByName.mat_earth_moss) matByName.mat_earth_moss.color.set(p.moss);
        if (matByName.mat_earth_brass) matByName.mat_earth_brass.color.set(p.brass);
        if (matByName.mat_ring_stone) matByName.mat_ring_stone.color.set(p.stoneDark);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_earth_crystal) {
            matByName.mat_earth_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_earth_crystal, g, 0.12);
            setNightEmissive(matByName.mat_earth_crystal, g, 0.55);
        }
        if (matByName.mat_earth_core) {
            matByName.mat_earth_core.color.set(g);
            setDayEmissive(matByName.mat_earth_core, g, 0.42);
            setNightEmissive(matByName.mat_earth_core, g, 1.45);
        }
        if (matByName.mat_earth_rune_decal) {
            setDayEmissive(matByName.mat_earth_rune_decal, g, 0.20);
            setNightEmissive(matByName.mat_earth_rune_decal, g, 1.05);
        }
    });

    // ---- 1. Grounded Octagonal Stone & Bronze Cradle Plinth ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.036 * S],
        [L.rPlinthBot * 0.86, 0.054 * S],
        [L.rPlinthTop, 0.098 * S],
        [L.rPlinthTop * 0.90, L.plinthH],
        [L.rPlinthTop * 0.58, L.plinthH - 0.016 * S],
        [0, L.plinthH - 0.020 * S]
    ], 8)));
    const plinthMesh = markNamedPart(makeMesh('earth_plinth_base', plinthBaseGeo, matStone));
    animGroup.add(plinthMesh);
    plinthBaseGeo.dispose();

    const plinthFootRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthBot * 0.84, 0.044 * S],
        [L.rPlinthBot * 0.96, 0.048 * S],
        [L.rPlinthBot * 0.96, 0.064 * S],
        [L.rPlinthBot * 0.80, 0.068 * S]
    ], 16));
    animGroup.add(makeMesh('earth_plinth_brass_ring', plinthFootRingGeo, matBrass));
    plinthFootRingGeo.dispose();

    const plinthLipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rPlinthTop * 0.86, L.plinthH - 0.014 * S],
        [L.rPlinthTop * 1.06, L.plinthH - 0.010 * S],
        [L.rPlinthTop * 1.06, L.plinthH + 0.012 * S],
        [L.rPlinthTop * 0.84, L.plinthH + 0.014 * S]
    ], 8)));
    animGroup.add(makeMesh('earth_plinth_upper_collar', plinthLipGeo, matStoneDark));
    plinthLipGeo.dispose();

    const mossCradleGeo = makeSmoothBlob(L.rPlinthTop * 0.64, {
        wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.1, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 11
    });
    const mossCradle = makeMesh('earth_plinth_moss_bed', mossCradleGeo, matMoss);
    mossCradle.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(mossCradle);
    mossCradleGeo.dispose();

    const stemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH - 0.012 * S],
        [0.036 * S, L.plinthH - 0.012 * S],
        [0.028 * S, L.coreY - L.rOrb * 0.72],
        [0, L.coreY - L.rOrb * 0.62]
    ], 6)));
    animGroup.add(makeMesh('earth_plinth_core_stem', stemGeo, matStoneDark));
    stemGeo.dispose();

    // 4 sculpted bronze cradle claws hugging strictly outside the orb's lower hemisphere
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rBase = L.rPlinthTop * 0.94;
        const rKnee = Math.max(L.rPlinthBot * 0.92, L.rOrb * 0.98 + 0.018 * S);
        const rGrip = L.rOrb * 0.94 + 0.014 * S;
        const yGrip = L.coreY - L.rOrb * 0.22;
        const clawPts = [
            [c * rBase, L.plinthH - 0.022 * S, s * rBase],
            [c * rKnee, L.plinthH + 0.042 * S, s * rKnee],
            [c * (rGrip + 0.008 * S), yGrip - 0.026 * S, s * (rGrip + 0.008 * S)],
            [c * rGrip, yGrip + 0.018 * S, s * rGrip]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.016 * S, 0.014 * S, 0.011 * S, 0.007 * S], 10, 6, { profile: 'd_trim' }));
        animGroup.add(markNamedPart(makeMesh(`earth_cradle_claw_${i + 1}`, clawGeo, matBrass)));
        clawGeo.dispose();

        const rivet = makeMesh(`earth_claw_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(c * (rBase + 0.006 * S), L.plinthH + 0.002 * S, s * (rBase + 0.006 * S));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Front (+Z) & Back (-Z) rune plaques on plinth for hero & back_34 storytelling
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.018 * S, 0.006 * S, 2, 2.4));
    for (const [tag, zSign, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const plaque = makeMesh(`earth_plinth_plaque_${tag}`, plaqueGeo, matStoneDark);
        plaque.position.set(0, 0.066 * S, zSign * (L.rPlinthBot * 0.85));
        animGroup.add(plaque);
        mountSurfaceDecal(`earth_plinth_rune_${tag}`, plaque, matRuneDecal, [0.048 * S, 0.048 * S], {
            face: faceName,
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // ---- 2. Central Elemental Earth Orb (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 8,
            spinAxis: 'y',
            bobAmpMeters: 0.010 * S,
            bobHz: 0.65
        }
    });

    // Opaque luminous inner crystalline core visible through tectonic rifts
    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCore, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, seed: 23
    })));
    corePivot.add(markNamedPart(makeMesh('earth_orb_mana_core', innerCoreGeo, matCore, false)));
    innerCoreGeo.dispose();

    // 6 sculpted interlocking tectonic rock shell plates leaving glowing rift veins
    const plateSpecs = [
        { id: 'plate_front_l', az: 32, el: 12, rx: 0.58, ry: 0.52, rz: 0.34, mat: matStone, seed: 31 },
        { id: 'plate_front_r', az: -34, el: -10, rx: 0.56, ry: 0.50, rz: 0.34, mat: matStoneDark, seed: 37 },
        { id: 'plate_side_l', az: 102, el: -6, rx: 0.54, ry: 0.52, rz: 0.32, mat: matStoneDark, seed: 41 },
        { id: 'plate_side_r', az: -104, el: 14, rx: 0.55, ry: 0.50, rz: 0.32, mat: matStone, seed: 43 },
        { id: 'plate_back_l', az: 152, el: 18, rx: 0.56, ry: 0.50, rz: 0.34, mat: matStone, seed: 47 },
        { id: 'plate_back_r', az: -156, el: -16, rx: 0.58, ry: 0.48, rz: 0.34, mat: matStoneDark, seed: 53 }
    ];
    for (const p of plateSpecs) {
        const azRad = p.az * Math.PI / 180;
        const elRad = p.el * Math.PI / 180;
        const nx = Math.sin(azRad) * Math.cos(elRad);
        const ny = Math.sin(elRad);
        const nz = Math.cos(azRad) * Math.cos(elRad);
        const plateGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rOrb * 0.86, {
            wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.8, scaleX: p.rx, scaleY: p.ry, scaleZ: p.rz, seed: p.seed
        })));
        const plateMesh = markNamedPart(makeMesh(`earth_orb_${p.id}`, plateGeo, p.mat));
        const dist = L.rOrb * 0.68;
        plateMesh.position.set(nx * dist, ny * dist, nz * dist);
        plateMesh.lookAt(nx * 2, ny * 2, nz * 2);
        plateMesh.rotation.z += (rand() - 0.5) * 0.14;
        corePivot.add(plateMesh);
        plateGeo.dispose();
    }

    // Polar stone caps (flattened top crown cap hosts top-down rune medallion)
    const topCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.rOrb * 0.66],
        [L.rOrb * 0.54, L.rOrb * 0.72],
        [L.rOrb * 0.48, L.rOrb * 0.96],
        [L.rOrb * 0.34, L.rOrb * 1.02],
        [0, L.rOrb * 1.02]
    ], 8)));
    const topCapMesh = markNamedPart(makeMesh('earth_orb_crown_cap', topCapGeo, matStone));
    corePivot.add(topCapMesh);
    topCapGeo.dispose();

    mountSurfaceDecal('earth_orb_crown_rune', topCapMesh, matRuneDecal, [L.rOrb * 0.54, L.rOrb * 0.54], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: corePivot
    });

    const botCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rOrb * 0.98],
        [L.rOrb * 0.42, -L.rOrb * 0.94],
        [L.rOrb * 0.56, -L.rOrb * 0.72],
        [0, -L.rOrb * 0.64]
    ], 8)));
    corePivot.add(makeMesh('earth_orb_south_cap', botCapGeo, matStoneDark));
    botCapGeo.dispose();

    // Sculpted brass equatorial rune band with 4 chunky studs
    const bandPts = [];
    const bandSegs = 24;
    for (let i = 0; i <= bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        bandPts.push([Math.cos(a) * (L.rOrb * 0.96), Math.sin(a * 2) * (0.010 * S), Math.sin(a) * (L.rOrb * 0.96)]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.0085 * S, 24, 6, { profile: 'strap', closed: true }));
    corePivot.add(makeMesh('earth_orb_brass_band', bandGeo, matBrass));
    bandGeo.dispose();

    const bandStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`earth_orb_band_stud_${i + 1}`, bandStudGeo, matBrass);
        stud.position.set(Math.cos(a) * (L.rOrb * 0.98), 0, Math.sin(a) * (L.rOrb * 0.98));
        corePivot.add(stud);
    }
    bandStudGeo.dispose();

    // 6 Asymmetric Faceted Mineral Crystal Spires embedded cleanly into tectonic plates
    const crystalSpecs = [
        { id: 'hero_spire', az: 38, el: 44, rBase: 0.022 * S, h: 0.072 * S },
        { id: 'twin_spire', az: 58, el: 30, rBase: 0.015 * S, h: 0.048 * S },
        { id: 'left_spire', az: -56, el: 38, rBase: 0.018 * S, h: 0.056 * S },
        { id: 'back_hero', az: 148, el: 42, rBase: 0.020 * S, h: 0.062 * S },
        { id: 'back_twin', az: -140, el: 28, rBase: 0.015 * S, h: 0.046 * S },
        { id: 'lower_accent', az: -22, el: -34, rBase: 0.014 * S, h: 0.040 * S }
    ];
    for (const cs of crystalSpecs) {
        const azRad = cs.az * Math.PI / 180;
        const elRad = cs.el * Math.PI / 180;
        const dir = new THREE.Vector3(
            Math.sin(azRad) * Math.cos(elRad),
            Math.sin(elRad),
            Math.cos(azRad) * Math.cos(elRad)
        ).normalize();
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [cs.rBase, 0.008 * S],
            [cs.rBase * 0.88, cs.h * 0.68],
            [0, cs.h]
        ], 6)));
        const spireMesh = markNamedPart(makeMesh(`earth_crystal_${cs.id}`, spireGeo, matCrystal));
        const rootPos = dir.clone().multiplyScalar(L.rOrb * 0.78);
        spireMesh.position.copy(rootPos);
        spireMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        corePivot.add(spireMesh);
        spireGeo.dispose();
    }

    // 4 Velvety Matte Moss Ledges clinging to upper tectonic shoulders
    const mossSpecs = [
        { id: 'front_l', az: 16, el: 42, r: 0.032 * S, seed: 61 },
        { id: 'side_r', az: -84, el: 34, r: 0.030 * S, seed: 67 },
        { id: 'back_r', az: -158, el: 40, r: 0.034 * S, seed: 71 },
        { id: 'back_l', az: 112, el: 24, r: 0.026 * S, seed: 73 }
    ];
    for (const ms of mossSpecs) {
        const azRad = ms.az * Math.PI / 180;
        const elRad = ms.el * Math.PI / 180;
        const dir = new THREE.Vector3(
            Math.sin(azRad) * Math.cos(elRad),
            Math.sin(elRad),
            Math.cos(azRad) * Math.cos(elRad)
        ).normalize();
        const mossGeo = makeSmoothBlob(ms.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.05, seed: ms.seed
        });
        const mossMesh = makeMesh(`earth_orb_moss_${ms.id}`, mossGeo, matMoss);
        mossMesh.position.copy(dir.clone().multiplyScalar(L.rOrb * 0.90));
        mossMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        mossMesh.rotation.y += (rand() - 0.5) * 0.4;
        corePivot.add(mossMesh);
        mossGeo.dispose();
    }

    // ---- 3. Dual Orbiting Runic Stone & Brass Rings (hasOrbitingRings) ----
    if (hasOrbitingRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.30, 0, 0.14] });

        const ring1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [L.rRing1In, -0.011 * S],
            [L.rRing1Out, -0.008 * S],
            [L.rRing1Out, 0.008 * S],
            [L.rRing1In, 0.011 * S],
            [L.rRing1In, -0.011 * S]
        ], 16)));
        const ring1Mesh = markNamedPart(makeMesh('earth_orbit_stone_ring', ring1Geo, matRingStone));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const rRing1Mid = (L.rRing1In + L.rRing1Out) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const clasp = makeMesh(`earth_ring1_clasp_${i + 1}`, claspGeo, matRingBrass);
            clasp.position.set(Math.cos(a) * rRing1Mid, 0, Math.sin(a) * rRing1Mid);
            clasp.rotation.y = -a;
            clasp.userData.allowFloat = true;
            ring1Offset.add(clasp);
        }
        claspGeo.dispose();

        for (const [ci, ca, cy] of [[1, 0.78, 0.022], [2, 3.92, -0.022]]) {
            const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.016 * S, {
                wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.5, scaleX: 1.1, scaleY: 0.8, scaleZ: 0.9, seed: 80 + ci
            })));
            const chip = makeMesh(`earth_orbit_pebble_${ci}`, chipGeo, matStone);
            chip.position.set(Math.cos(ca) * (L.rRing1Out + 0.012 * S), cy * S, Math.sin(ca) * (L.rRing1Out + 0.012 * S));
            chip.userData.allowFloat = true;
            ring1Offset.add(chip);
            chipGeo.dispose();
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0, -0.22] });

        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2In, -0.006 * S],
            [L.rRing2Out, -0.004 * S],
            [L.rRing2Out, 0.004 * S],
            [L.rRing2In, 0.006 * S],
            [L.rRing2In, -0.006 * S]
        ], 20));
        const ring2Mesh = markNamedPart(makeMesh('earth_orbit_brass_ring', ring2Geo, matRingBrass));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S],
            [0.013 * S, 0],
            [0, 0.028 * S]
        ], 6)));
        const rRing2Mid = (L.rRing2In + L.rRing2Out) * 0.5;
        for (let i = 0; i < 3; i++) {
            const a = (i * 2 * Math.PI) / 3 + 0.35;
            const shard = markNamedPart(makeMesh(`earth_orbit_shard_${i + 1}`, shardGeo, matCrystal));
            shard.position.set(Math.cos(a) * rRing2Mid, 0.006 * S, Math.sin(a) * rRing2Mid);
            shard.rotation.z = 0.22;
            shard.rotation.y = -a;
            shard.userData.allowFloat = true;
            ring2Offset.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_earth_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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