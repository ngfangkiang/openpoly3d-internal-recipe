// Asset: sliced_pie_chart_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | SubCategory: icon_typography
// 4-slice G2 beveled pie chart with exploded hero wedge, 512px telemetry decals, rear service bay, optional plinth & orbit ring.

export const meta = {
    id: 'sliced_pie_chart_icon',
    name: 'Sliced Pie Chart Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'dataviz_display'],
    sceneTags: ['ui', 'icon', 'pie_chart', 'dataviz', 'analytics', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'fintech_mint', 'royal_sunset'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Pie Icon', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Minimal Chart', values: { colorway: 'fintech_mint', accentColor: '', extrudeDepth: 0.16, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunset Analytics', values: { colorway: 'royal_sunset', accentColor: '', extrudeDepth: 0.30, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Chart', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Pedestal Mint', values: { colorway: 'fintech_mint', accentColor: '#FF9E2C', extrudeDepth: 0.20, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['kpi_bar_chart_icon', 'analytics_dashboard_card', 'growth_arrow_trophy', 'cloud_database_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'fintech_mint', 'royal_sunset'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.30, 0.22);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: {
            primary: '#2F6FD6',
            secondary: '#E6EEF8',
            metal: '#B8C4D0',
            hero: '#FF5E6C',
            plinth: '#232832',
            glow: '#00E5FF'
        },
        fintech_mint: {
            primary: '#2E9B6E',
            secondary: '#EAF5F0',
            metal: '#C5CFD8',
            hero: '#FF9E2C',
            plinth: '#1F2A2E',
            glow: '#3FB950'
        },
        royal_sunset: {
            primary: '#5C4BD6',
            secondary: '#F5ECE2',
            metal: '#D4A24C',
            hero: '#FF4B7D',
            plinth: '#28222C',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rPie: 0.42 * S,
        rInner: 0.036 * S,
        rBackplate: 0.39 * S,
        rHub: 0.105 * S,
        rRing: 0.57 * S,
        rBolt: 0.022 * S,
        rPip: 0.042 * S,
        pieD: extrudeDepth * S,
        backplateD: 0.048 * S,
        slicePull: 0.115 * S,
        sliceFwdZ: 0.024 * S,
        plinthW: 0.78 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.21 * S,
        chartY: hasPedestal ? (0.15 * S + 0.19 * S + 0.42 * S) : 0
    });

    const matPrimary = makeMat('mat_pie_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matSecondary = makeMat('mat_pie_secondary', 'primary_surface', {
        color: pal.secondary, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.20
    });
    const matMetal = makeMat('mat_pie_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHero = makeMat('mat_pie_hero', 'cloth_accent', {
        color: pal.hero, roughness: 0.22, metalness: 0.08, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matPlinth = makeMat('mat_pie_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pie_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_pie_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pie_primary) matByName.mat_pie_primary.color.set(p.primary);
        if (matByName.mat_pie_secondary) matByName.mat_pie_secondary.color.set(p.secondary);
        if (matByName.mat_pie_metal) matByName.mat_pie_metal.color.set(p.metal);
        if (matByName.mat_pie_hero) matByName.mat_pie_hero.color.set(p.hero);
        if (matByName.mat_pie_plinth) matByName.mat_pie_plinth.color.set(p.plinth);
        if (matByName.mat_pie_glow) {
            matByName.mat_pie_glow.color.set(g);
            setDayEmissive(matByName.mat_pie_glow, g, 0.35);
            setNightEmissive(matByName.mat_pie_glow, g, 1.55);
        }
    });

    function makePieWedgePoints(rIn, rOut, startDeg, endDeg, segs) {
        const pts = [];
        const a0 = (startDeg * Math.PI) / 180;
        const a1 = (endDeg * Math.PI) / 180;
        for (let i = 0; i <= segs; i++) {
            const a = a0 + (a1 - a0) * (i / segs);
            pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        const innerSegs = Math.max(2, Math.floor(segs / 4));
        for (let i = innerSegs; i >= 0; i--) {
            const a = a0 + (a1 - a0) * (i / innerSegs);
            pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return pts;
    }

    const backplateGeo = makeLatheProfile([
        [0, -L.backplateD * 0.5],
        [L.rBackplate * 0.88, -L.backplateD * 0.5],
        [L.rBackplate, -L.backplateD * 0.24],
        [L.rBackplate, L.backplateD * 0.32],
        [L.rBackplate * 0.94, L.backplateD * 0.5],
        [0, L.backplateD * 0.5]
    ], 32);
    const backplate = markNamedPart(makeMesh('pie_backplate', backplateGeo, matPlinth));
    backplate.rotation.x = Math.PI * 0.5;
    backplate.position.set(0, L.chartY, -L.pieD * 0.5 - L.backplateD * 0.32);
    animGroup.add(backplate);

    const rimBezelGeo = new THREE.TorusGeometry(L.rBackplate * 0.96, 0.018 * S, 10, 32);
    const rimBezel = markNamedPart(makeMesh('pie_rim_bezel', rimBezelGeo, matMetal));
    rimBezel.position.set(0, L.chartY, -L.pieD * 0.5 - L.backplateD * 0.14);
    animGroup.add(rimBezel);
    rimBezelGeo.dispose();

    const rearVent = markNamedPart(makeMesh(
        'pie_rear_vent_bay',
        makeRecessedPanel(L.rBackplate * 1.12, L.rBackplate * 0.72, 0.036 * S, 0.028 * S, 0.020 * S, 0.006 * S),
        matPlinth
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.chartY, -L.pieD * 0.5 - L.backplateD * 0.82 - 0.004 * S);
    animGroup.add(rearVent);

    const rearHubGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rHub * 0.84, -0.016 * S],
        [L.rHub * 0.96, 0],
        [L.rHub * 0.78, 0.016 * S],
        [0, 0.016 * S]
    ], 20);
    const rearHub = markNamedPart(makeMesh('pie_rear_hub_cap', rearHubGeo, matMetal));
    rearHub.rotation.x = Math.PI * 0.5;
    rearHub.position.set(0, L.chartY, -L.pieD * 0.5 - L.backplateD * 0.82 - 0.022 * S);
    animGroup.add(rearHub);

    const boltGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rBolt, -0.012 * S],
        [L.rBolt, 0.008 * S],
        [L.rBolt * 0.72, 0.016 * S],
        [0, 0.016 * S]
    ], 8);
    const rearBoltAngles = [45, 135, 225, 315];
    for (let i = 0; i < rearBoltAngles.length; i++) {
        const a = (rearBoltAngles[i] * Math.PI) / 180;
        const bolt = makeMesh(`pie_rear_bolt_${i}`, boltGeo, matMetal);
        bolt.rotation.x = -Math.PI * 0.5;
        bolt.position.set(
            Math.cos(a) * L.rBackplate * 0.74,
            L.chartY + Math.sin(a) * L.rBackplate * 0.74,
            -L.pieD * 0.5 - L.backplateD * 0.76
        );
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const wedgeOpts = { axis: 'z', bevelSegments: 3, cornerRadius: 0.012 * S, cornerSegments: 3, smoothBevel: true };
    const wedgePrimaryGeo = makeBeveledExtrude(makePieWedgePoints(L.rInner, L.rPie, 114, 250, 22), L.pieD, 0.020 * S, wedgeOpts);
    const wedgePrimary = markNamedPart(makeMesh('pie_wedge_primary', wedgePrimaryGeo, matPrimary));
    wedgePrimary.position.set(0, L.chartY, 0);
    animGroup.add(wedgePrimary);

    const wedgeSecondaryGeo = makeBeveledExtrude(makePieWedgePoints(L.rInner, L.rPie * 0.985, 256, 342, 16), L.pieD * 0.94, 0.018 * S, wedgeOpts);
    const wedgeSecondary = markNamedPart(makeMesh('pie_wedge_secondary', wedgeSecondaryGeo, matSecondary));
    wedgeSecondary.position.set(0, L.chartY, -0.006 * S);
    animGroup.add(wedgeSecondary);

    const wedgeTertiaryGeo = makeBeveledExtrude(makePieWedgePoints(L.rInner, L.rPie * 0.97, 66, 108, 12), L.pieD * 0.90, 0.016 * S, wedgeOpts);
    const wedgeTertiary = markNamedPart(makeMesh('pie_wedge_tertiary', wedgeTertiaryGeo, matMetal));
    wedgeTertiary.position.set(0, L.chartY, -0.010 * S);
    animGroup.add(wedgeTertiary);

    const tickAngles = [111, 253, 345];
    const studGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    for (let i = 0; i < tickAngles.length; i++) {
        const a = (tickAngles[i] * Math.PI) / 180;
        const stud = makeMesh(`pie_tick_pin_${i}`, studGeo, matMetal);
        stud.position.set(
            Math.cos(a) * (L.rBackplate * 0.94),
            L.chartY + Math.sin(a) * (L.rBackplate * 0.94),
            -L.pieD * 0.25
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    const heroMidRad = (31 * Math.PI) / 180;
    const heroPullX = Math.cos(heroMidRad) * L.slicePull;
    const heroPullY = Math.sin(heroMidRad) * L.slicePull;

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chartY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-10, 10] },
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0.014 * S, bobHz: 0.85, swayAmpDeg: 2.2, swayHz: 0.7 }
    }));

    const wedgeHeroGeo = makeBeveledExtrude(makePieWedgePoints(L.rInner, L.rPie * 1.02, 2, 60, 14), L.pieD * 1.04, 0.022 * S, wedgeOpts);
    const wedgeHero = markNamedPart(makeMesh('pie_wedge_hero', wedgeHeroGeo, matHero));
    wedgeHero.position.set(heroPullX, heroPullY, L.sliceFwdZ);
    corePivot.add(wedgeHero);

    const heroRibGeo = makeBeveledExtrude(makePieWedgePoints(L.rPie * 0.88, L.rPie * 0.95, 10, 52, 10), 0.018 * S, 0.005 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S, smoothBevel: true
    });
    const heroRib = markNamedPart(makeMesh('pie_hero_accent_rib', heroRibGeo, matGlow, false));
    heroRib.position.set(heroPullX, heroPullY, L.sliceFwdZ + L.pieD * 0.52 + 0.008 * S);
    corePivot.add(heroRib);

    makeStrutBetween(
        'pie_hero_connector_strut',
        [Math.cos(heroMidRad) * (L.rHub * 0.55), Math.sin(heroMidRad) * (L.rHub * 0.55), 0],
        [heroPullX + Math.cos(heroMidRad) * (L.rPie * 0.28), heroPullY + Math.sin(heroMidRad) * (L.rPie * 0.28), L.sliceFwdZ],
        [0.024 * S, 0.020 * S],
        matMetal,
        { embed: 0.024 * S, radialSeg: 10, parent: corePivot }
    );

    const calloutPin = makeMesh('pie_hero_callout_pin', makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal);
    calloutPin.rotation.z = heroMidRad;
    calloutPin.position.set(
        heroPullX + Math.cos(heroMidRad) * (L.rPie * 1.02 + 0.012 * S),
        heroPullY + Math.sin(heroMidRad) * (L.rPie * 1.02 + 0.012 * S),
        L.sliceFwdZ
    );
    corePivot.add(calloutPin);

    const hubBaseGeo = makeLatheProfile([
        [0, -0.025 * S],
        [L.rHub, -0.025 * S],
        [L.rHub * 1.06, 0.010 * S],
        [L.rHub * 0.92, 0.032 * S],
        [0, 0.032 * S]
    ], 24);
    const hubBase = markNamedPart(makeMesh('pie_hub_base', hubBaseGeo, matMetal));
    hubBase.rotation.x = Math.PI * 0.5;
    hubBase.position.set(0, L.chartY, L.pieD * 0.5 + 0.006 * S);
    animGroup.add(hubBase);

    const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.82, 0.016 * S, 10, 24);
    const hubRing = makeMesh('pie_hub_ring', hubRingGeo, matPlinth);
    hubRing.position.set(0, L.chartY, L.pieD * 0.5 + 0.034 * S);
    animGroup.add(hubRing);
    hubRingGeo.dispose();

    const hubCore = markNamedPart(makeMesh('pie_hub_core_glow', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub * 0.44, 0))), matGlow, false));
    hubCore.position.set(0, L.chartY, L.pieD * 0.5 + 0.036 * S);
    animGroup.add(hubCore);

    const hubGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rHub * 0.78, 0],
        [L.rHub * 0.74, 0.022 * S],
        [L.rHub * 0.48, 0.046 * S],
        [0, 0.056 * S]
    ], 20);
    const hubGlass = markNamedPart(makeMesh('pie_hub_glass_dome', hubGlassGeo, matGlass, false));
    hubGlass.rotation.x = Math.PI * 0.5;
    hubGlass.position.set(0, L.chartY, L.pieD * 0.5 + 0.028 * S);
    animGroup.add(hubGlass);

    const matDecalPrimary = makeCanvasDecal('mat_pie_decal_primary', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(14, 22, 36, 0.78)';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 104px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('42%', w * 0.5, h * 0.46, w * 0.68);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.28, h * 0.66, w * 0.44, 16);
    }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true });

    mountSurfaceDecal('pie_decal_primary', wedgePrimary, matDecalPrimary, [0.155 * S, 0.155 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [-0.03 * S, 0.0], parent: animGroup
    });

    const matDecalHero = makeCanvasDecal('mat_pie_decal_hero', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 14, 24, 0.82)';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 108px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('24%', w * 0.5, h * 0.48, w * 0.68);
    }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true });

    mountSurfaceDecal('pie_decal_hero', wedgeHero, matDecalHero, [0.135 * S, 0.135 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0.015 * S, -0.015 * S], parent: corePivot
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('pie_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`pie_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('pie_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_pie_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SHARE METRICS', 34, h * 0.38, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(34, h * 0.66, w * 0.48, 16);
            ctx2d.fillStyle = pal.hero;
            ctx2d.fillRect(34 + w * 0.52, h * 0.66, w * 0.24, 16);
        }, { width: 512, height: 160, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('pie_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const stem = markNamedPart(makeMesh('pie_stem', makeRoundedBox(0.13 * S, L.stemH + 0.06 * S, 0.14 * S, 0.024 * S, 2, roleProfile.smoothness), matMetal));
        stem.position.set(0, L.plinthH + L.stemH * 0.5, -0.02 * S);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('pie_stem_collar_bot', collarGeo, matSecondary);
        collarBot.position.set(0, L.plinthH + 0.016 * S, -0.02 * S);
        const collarTop = makeMesh('pie_stem_collar_top', collarGeo, matSecondary);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.02 * S, -0.02 * S);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.chartY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 10, 36);
        const ringMesh = makeMesh('pie_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.42, 0, -0.26);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPip, 0)));
        const pipMatList = [matGlow, matHero, matPrimary];
        const ringRotEuler = new THREE.Euler(0.42, 0, -0.26);
        for (let i = 0; i < 3; i++) {
            const a = (i * Math.PI * 2) / 3 + 0.35;
            const v = new THREE.Vector3(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0).applyEuler(ringRotEuler);
            const pip = makeMesh(`pie_orbit_pip_${i}`, pipGeo, pipMatList[i], false);
            pip.position.set(v.x, v.y, v.z);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.chartY + L.rPie + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pie_chart_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}