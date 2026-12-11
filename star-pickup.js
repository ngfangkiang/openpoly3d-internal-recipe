// Asset: star_pickup | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center
// Primary: Beveled G2 Star Body + Dual-Sided Faceted Core | Secondary: Plinth Cradle & Orbit Ring | Tertiary: Tip Finials, Clasps & Emblem Decal

export const meta = {
    id: 'star_pickup',
    name: 'Star Pickup',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic'],
    sceneTags: ['star', 'pickup', 'powerup', 'relic', 'collectible', 'celestial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        starPoints: { type: 'number', group: 'proportion', default: 5, min: 4, max: 6, step: 1 },
        starThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Star Relic', values: { rarity: 'legendary', accentColor: '', starPoints: 5, starThickness: 1.0, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Nova Shard', values: { rarity: 'rare', accentColor: '', starPoints: 4, starThickness: 0.80, hasOrbitRing: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Astral Hexastar', values: { rarity: 'epic', accentColor: '', starPoints: 6, starThickness: 1.20, hasOrbitRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Radiant Night Star', values: { rarity: 'legendary', accentColor: '#00E5FF', starPoints: 5, starThickness: 1.05, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Crimson Star', values: { rarity: 'epic', accentColor: '#FF3B6B', starPoints: 5, starThickness: 1.15, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_coin_pickup', 'heart_health_pickup', 'shield_orb_pickup', 'speed_bolt_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const starPoints = clampInt(options.starPoints, 4, 6, 5);
    const starThickness = clamp(options.starThickness, 0.75, 1.3, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, starPoints, starThickness, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { star: '#67D1FF', crest: '#A6E6FF', trim: '#B8C4D0', core: '#00E5FF', plinth: '#424A56', velvet: '#2F6FD6', badge: 'TIER II' },
        epic: { star: '#F4B942', crest: '#FFE08A', trim: '#D4A24C', core: '#C77DFF', plinth: '#4A3B5C', velvet: '#7B2CBF', badge: 'TIER III' },
        legendary: { star: '#FFD147', crest: '#FFF0A6', trim: '#E6A832', core: '#FF9E2C', plinth: '#4F4339', velvet: '#C93B4B', badge: 'STAR MAX' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        starPoints,
        plinthH: 0.056 * S,
        rPlinth: 0.132 * S,
        rOuter: 0.162 * S,
        rInner: 0.078 * S,
        starDepth: 0.054 * starThickness * S,
        starBevel: 0.015 * S,
        crestDepth: 0.016 * S,
        starCenterY: 0.258 * S,
        rBezel: 0.052 * S,
        rGem: 0.036 * S,
        rRing: 0.214 * S,
        rRingTube: 0.0082 * S
    });

    const matPlinth = makeMat('mat_star_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_star_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStarBody = makeMat('mat_star_body', 'primary_surface', {
        color: pal.star, roughness: 0.26, metalness: 0.44, hdrMetalness: 0.84,
        clearcoat: 0.35, clearcoatRoughness: 0.16, aoAxis: 'radial_y', aoMode: 'warm'
    });
    const matStarCrest = makeMat('mat_star_crest', 'secondary_trim', {
        color: pal.crest, roughness: 0.32, metalness: 0.36, hdrMetalness: 0.72,
        aoAxis: 'radial_y', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_star_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_star_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matLens = makeMat('mat_star_lens', 'glass_clear', {
        color: '#E8F8FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });

    const matPlaqueDecal = makeCanvasDecal('mat_star_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2420';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = Math.max(4, w * 0.035);
        ctx2d.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx2d.fillStyle = pal.star;
        ctx2d.beginPath();
        const cx = w * 0.22, cy = h * 0.50, r1 = h * 0.26, r2 = h * 0.11;
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rr = i % 2 === 0 ? r1 : r2;
            const px = cx + Math.cos(ang) * rr, py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.badge, w * 0.38, h * 0.52, w * 0.54);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_star_plinth) matByName.mat_star_plinth.color.set(p.plinth);
        if (matByName.mat_star_velvet) matByName.mat_star_velvet.color.set(p.velvet);
        if (matByName.mat_star_body) matByName.mat_star_body.color.set(p.star);
        if (matByName.mat_star_crest) matByName.mat_star_crest.color.set(p.crest);
        if (matByName.mat_star_trim) matByName.mat_star_trim.color.set(p.trim);
        if (matByName.mat_star_core) {
            matByName.mat_star_core.color.set(g);
            setDayEmissive(matByName.mat_star_core, g, 0.45);
            setNightEmissive(matByName.mat_star_core, g, 1.55);
        }
    });

    const buildStarPolygon2D = (pointsCount, rOut, rIn) => {
        const pts = [];
        const total = pointsCount * 2;
        for (let i = 0; i < total; i++) {
            const ang = Math.PI * 0.5 + (i * Math.PI) / pointsCount;
            const rr = i % 2 === 0 ? rOut : rIn;
            pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        return pts;
    };

    // ---- 1. Grounded Pedestal Plinth & Cradle ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.88, L.plinthH * 0.46],
        [L.rPlinth * 0.84, L.plinthH * 0.84],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('star_plinth_base', plinthGeo, matPlinth));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthFootTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.96, 0.002 * S],
        [L.rPlinth * 1.05, 0.004 * S],
        [L.rPlinth * 1.04, L.plinthH * 0.24],
        [L.rPlinth * 0.94, L.plinthH * 0.28]
    ], 16));
    animGroup.add(makeMesh('star_plinth_lower_rim', plinthFootTrimGeo, matTrim));
    plinthFootTrimGeo.dispose();

    const plinthTopBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.62, L.plinthH - 0.006 * S],
        [L.rPlinth * 0.78, L.plinthH - 0.006 * S],
        [L.rPlinth * 0.78, L.plinthH + 0.010 * S],
        [L.rPlinth * 0.62, L.plinthH + 0.010 * S]
    ], 16));
    animGroup.add(makeMesh('star_plinth_upper_bezel', plinthTopBezelGeo, matTrim));
    plinthTopBezelGeo.dispose();

    const velvetPadGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.63, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.58, L.plinthH + 0.014 * S],
        [0, L.plinthH + 0.018 * S]
    ], 16);
    animGroup.add(makeMesh('star_plinth_velvet_pad', velvetPadGeo, matVelvet));
    velvetPadGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`star_plinth_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * L.rPlinth * 0.87, L.plinthH * 0.64, Math.sin(ang) * L.rPlinth * 0.87);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.4));
    const plaqueMesh = makeMesh('star_plinth_plaque', plaqueGeo, matTrim);
    plaqueMesh.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.86);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('star_plinth_emblem_decal', plaqueMesh, matPlaqueDecal, [0.072 * S, 0.026 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, parent: animGroup
    });

    const cradleTopY = L.starCenterY - L.rInner * 0.82;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.72],
        [0.034 * S, L.plinthH * 0.72],
        [0.024 * S, L.plinthH + 0.024 * S],
        [0.016 * S, (L.plinthH + cradleTopY) * 0.52],
        [0.026 * S, cradleTopY - 0.008 * S],
        [0.030 * S, cradleTopY + 0.016 * S],
        [0, cradleTopY + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('star_cradle_stem', stemGeo, matTrim)));
    stemGeo.dispose();

    for (const [si, sgn] of [-1, 1].entries()) {
        const armPts = [
            [sgn * 0.018 * S, cradleTopY - 0.016 * S, 0],
            [sgn * 0.056 * S, cradleTopY + 0.010 * S, 0],
            [sgn * 0.072 * S, cradleTopY + 0.044 * S, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.010 * S, 0.008 * S, 0.006 * S], 10, 8, { profile: 'round' });
        animGroup.add(makeMesh(`star_cradle_arm_${si === 0 ? 'r' : 'l'}`, armGeo, matTrim));
        armGeo.dispose();
    }

    // ---- 2. Core Pivot & Sculpted Dual-Sided Star Body ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.starCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    });

    const outerStarPts = buildStarPolygon2D(L.starPoints, L.rOuter, L.rInner);
    const starBodyGeo = makeBeveledExtrude(outerStarPts, L.starDepth, L.starBevel, {
        axis: 'z',
        cornerRadius: 0.015 * S,
        cornerSegments: 3,
        bevelDepth: L.starDepth * 0.42,
        bevelSegments: 3,
        smoothBevel: true,
        bevelHighlight: 0.16
    });
    const starBodyMesh = markNamedPart(makeMesh('star_body_main', starBodyGeo, matStarBody));
    corePivot.add(starBodyMesh);
    starBodyGeo.dispose();

    const innerCrestPts = buildStarPolygon2D(L.starPoints, L.rOuter * 0.70, L.rInner * 0.68);
    const crestGeo = makeBeveledExtrude(innerCrestPts, L.crestDepth, 0.006 * S, {
        axis: 'z',
        cornerRadius: 0.009 * S,
        cornerSegments: 2,
        bevelDepth: 0.006 * S,
        bevelSegments: 2,
        smoothBevel: true,
        bevelHighlight: 0.14
    });
    const halfBodyZ = L.starDepth * 0.5 + L.starDepth * 0.42;
    for (const [ci, zSign] of [1, -1].entries()) {
        const crestMesh = makeMesh(`star_crest_${ci === 0 ? 'front' : 'back'}`, crestGeo, matStarCrest);
        crestMesh.position.set(0, 0, zSign * (halfBodyZ - 0.006 * S));
        corePivot.add(crestMesh);
    }
    crestGeo.dispose();

    const tipFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, L.starDepth * 1.18, 0.004 * S, 2, 2.4));
    for (let i = 0; i < L.starPoints; i++) {
        const tipAng = Math.PI * 0.5 + (i * 2 * Math.PI) / L.starPoints;
        const tipMesh = makeMesh(`star_tip_finial_${i + 1}`, tipFinialGeo, matTrim);
        tipMesh.position.set(Math.cos(tipAng) * (L.rOuter - 0.004 * S), Math.sin(tipAng) * (L.rOuter - 0.004 * S), 0);
        tipMesh.rotation.z = tipAng - Math.PI * 0.5;
        corePivot.add(tipMesh);

        const valAng = tipAng + Math.PI / L.starPoints;
        const claspMesh = makeMesh(`star_valley_clasp_${i + 1}`, claspGeo, matTrim);
        claspMesh.position.set(Math.cos(valAng) * (L.rInner - 0.003 * S), Math.sin(valAng) * (L.rInner - 0.003 * S), 0);
        claspMesh.rotation.z = valAng;
        corePivot.add(claspMesh);
    }
    tipFinialGeo.dispose();
    claspGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBezel * 0.72, 0],
        [L.rBezel, 0.004 * S],
        [L.rBezel, 0.016 * S],
        [L.rBezel * 0.78, 0.022 * S],
        [L.rBezel * 0.66, 0.014 * S]
    ], 16));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 1)));
    const lensGeo = makeLatheProfile([
        [0, 0.018 * S],
        [L.rBezel * 0.42, 0.016 * S],
        [L.rBezel * 0.70, 0.008 * S],
        [L.rBezel * 0.76, 0]
    ], 16);

    const medallionZ = halfBodyZ + L.crestDepth * 0.35;
    for (const [mi, zSign] of [1, -1].entries()) {
        const tag = mi === 0 ? 'front' : 'back';
        const bezelMesh = makeMesh(`star_core_bezel_${tag}`, bezelGeo, matTrim);
        bezelMesh.position.set(0, 0, zSign * medallionZ);
        bezelMesh.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        corePivot.add(bezelMesh);

        const gemMesh = markNamedPart(makeMesh(`star_core_gem_${tag}`, coreGemGeo, matCore, false));
        gemMesh.position.set(0, 0, zSign * (medallionZ + 0.006 * S));
        gemMesh.scale.set(1.0, 1.0, 0.52);
        corePivot.add(gemMesh);

        const lensMesh = makeMesh(`star_core_lens_${tag}`, lensGeo, matLens, false);
        lensMesh.position.set(0, 0, zSign * (medallionZ + 0.012 * S));
        lensMesh.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        corePivot.add(lensMesh);
    }
    bezelGeo.dispose();
    coreGemGeo.dispose();
    lensGeo.dispose();

    // ---- 3. Optional Orbiting Celestial Ring & Mini-Starlets ----
    if (hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.starCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.30, 0, -0.22] });

        const ringPts = [];
        const ringSamples = 28;
        for (let i = 0; i < ringSamples; i++) {
            const ang = (i / ringSamples) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * L.rRing, 0, Math.sin(ang) * L.rRing]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, 32, 8, {
            profile: 'd_trim', closed: true, normalHint: [0, 1, 0]
        }));
        const ringMesh = markNamedPart(makeMesh('star_orbit_ring', ringGeo, matTrim));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const miniStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        const collarGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
        for (let i = 0; i < 3; i++) {
            const ang = (i * 2 * Math.PI) / 3 + 0.35;
            const ox = Math.cos(ang) * L.rRing;
            const oz = Math.sin(ang) * L.rRing;

            const orbCollar = makeMesh(`star_orbit_collar_${i + 1}`, collarGeo, matTrim);
            orbCollar.position.set(ox, 0, oz);
            orbCollar.rotation.y = -ang;
            orbCollar.userData.allowFloat = true;
            ringOffset.add(orbCollar);

            const miniStar = makeMesh(`star_orbit_gem_${i + 1}`, miniStarGeo, matCore, false);
            miniStar.position.set(ox, 0, oz);
            miniStar.rotation.set(0.3, ang, 0.4);
            miniStar.userData.allowFloat = true;
            ringOffset.add(miniStar);
        }
        miniStarGeo.dispose();
        collarGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.starCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_star_pickup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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