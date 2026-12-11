// Asset: alien_ufo_saucer | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'alien_ufo_saucer',
    name: 'Alien UFO Flying Saucer',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'hover_flight'],
    sceneTags: ['space', 'ufo', 'saucer', 'alien', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'exoplanet_neon', options: ['exoplanet_neon', 'stealth_obsidian', 'cosmic_alloy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        saucerRadius: { type: 'number', group: 'proportion', default: 2.10, min: 1.80, max: 2.50, step: 0.10 },
        domeHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.55, max: 0.90, step: 0.05 },
        hasOrbiterRings: { type: 'boolean', group: 'structure', default: true },
        hoverHeight: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 0.40, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Exoplanet Neon', values: { colorway: 'exoplanet_neon', accentColor: '', saucerRadius: 2.10, domeHeight: 0.72, hasOrbiterRings: true, hoverHeight: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Interceptor', values: { colorway: 'cosmic_alloy', accentColor: '', saucerRadius: 1.80, domeHeight: 0.55, hasOrbiterRings: false, hoverHeight: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mothership', values: { colorway: 'exoplanet_neon', accentColor: '', saucerRadius: 2.50, domeHeight: 0.90, hasOrbiterRings: true, hoverHeight: 0.30, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abduction Mode Night', values: { colorway: 'stealth_obsidian', accentColor: '#FF3B6B', saucerRadius: 2.20, domeHeight: 0.75, hasOrbiterRings: true, hoverHeight: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cosmic Invader', values: { colorway: 'cosmic_alloy', accentColor: '#FF9E2C', saucerRadius: 2.00, domeHeight: 0.65, hasOrbiterRings: true, hoverHeight: 0.10, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_solar_obelisk', 'golden_patrol_cruiser', 'golden_vinyl_ranger', 'golden_spider_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['exoplanet_neon', 'stealth_obsidian', 'cosmic_alloy'], 'exoplanet_neon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const saucerRadius = clamp(options.saucerRadius, 1.80, 2.50, 2.10);
    const domeHeight = clamp(options.domeHeight, 0.55, 0.90, 0.72);
    const hasOrbiterRings = options.hasOrbiterRings !== undefined ? Boolean(options.hasOrbiterRings) : true;
    const hoverHeight = clamp(options.hoverHeight, 0.0, 0.40, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, saucerRadius, domeHeight, hasOrbiterRings, hoverHeight, nightMode, scale: S });

    const PALETTES = {
        exoplanet_neon: { hull: '#525964', trim: '#2E333B', dome: '#8FD3F4', metal: '#B8C4D0', light: '#00E5FF' },
        stealth_obsidian: { hull: '#1F232A', trim: '#121418', dome: '#FF3B6B', metal: '#3A414A', light: '#FF3B6B' },
        cosmic_alloy: { hull: '#8892A0', trim: '#3A414A', dome: '#FFF6E5', metal: '#D4A24C', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.exoplanet_neon;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        radius: saucerRadius * S,
        domeH: domeHeight * S,
        totalH: (0.42 + domeHeight) * S,
        bottomOffset: (0.12 + hoverHeight) * S,
        coreRadius: saucerRadius * 0.42 * S
    });

    const matHull = makeMat('mat_ufo_hull', 'primary_surface', { color: pal.hull, roughness: 0.22, metalness: 0.42, hdrClearcoat: 0.70 });
    const matTrim = makeMat('mat_ufo_trim', 'secondary_trim', { color: pal.trim, roughness: 0.65, metalness: 0.10, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_ufo_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.55 });
    const matDome = makeMat('mat_ufo_dome', 'glass_clear', { color: pal.dome, roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_ufo_light', 'emissive_core', {
        color: lightHex, roughness: 0.15, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.8 : 0.4,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.4, nightEmissive: lightHex, nightEmissiveIntensity: 1.8, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.exoplanet_neon;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ufo_hull) matByName.mat_ufo_hull.color.set(p.hull);
        if (matByName.mat_ufo_trim) matByName.mat_ufo_trim.color.set(p.trim);
        if (matByName.mat_ufo_metal) matByName.mat_ufo_metal.color.set(p.metal);
        if (matByName.mat_ufo_light) {
            matByName.mat_ufo_light.color.set(lx);
            setDayEmissive(matByName.mat_ufo_light, lx, 0.4);
            setNightEmissive(matByName.mat_ufo_light, lx, 1.8);
        }
    });

    // Root Float Pivot for hover bobbing simulation
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.bottomOffset, 0], {
        role: 'prismatic_slide', order: 'YXZ', axes: ['y'], limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.04 * S, bobHz: 0.72 }
    }));

    // Primary saucer chassis mesh
    // We build a classic disk profile with a rounded outer edge using makeLatheProfile
    const discProfile = [
        [0, 0],
        [L.coreRadius, 0.02 * S],
        [L.radius * 0.72, 0.08 * S],
        [L.radius, 0.18 * S],
        [L.radius * 0.98, 0.26 * S],
        [L.coreRadius * 1.10, 0.36 * S],
        [0, 0.40 * S]
    ];
    const saucerGeo = makeLatheProfile(discProfile, 32);
    const saucerMesh = makeMesh('ufo_saucer_hull', bakeConvexEdgeHighlight(saucerGeo), matHull);
    floatPivot.add(saucerMesh);
    saucerGeo.dispose();

    // Bottom gravitational engine / abduction beam core projector
    const beamCoreGeo = makeLatheProfile([[0, -0.05 * S], [L.coreRadius * 0.5, -0.02 * S], [L.coreRadius * 0.75, 0.02 * S], [0, 0.04 * S]], 16);
    const beamCore = makeMesh('ufo_beam_projector', beamCoreGeo, matLight);
    beamCore.position.set(0, 0.01 * S, 0);
    floatPivot.add(beamCore);
    beamCoreGeo.dispose();

    // Outer rotating stabilizer ring (Adds highly dynamic tertiary kinetic feedback)
    const ringPivot = mountPivotAtLocal('rotor_pivot', floatPivot, [0, 0.20 * S, 0], {
        role: 'rotary_mechanism', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12 }
    });

    // Structural elements on the rotating outer hull (Sci-fi panels, retro thrusters)
    const trimGeo = makeRoundedBox(L.radius * 0.18, 0.06 * S, 0.12 * S, 0.015 * S, 2, 2.2);
    for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const panel = makeMesh(`outer_panel_${i}`, trimGeo, matTrim);
        panel.position.set(Math.cos(angle) * L.radius * 0.86, 0.01 * S, Math.sin(angle) * L.radius * 0.86);
        panel.rotation.y = -angle;
        panel.rotation.x = 0.08;
        ringPivot.add(panel);

        // Nodes of glowing alien neon light along the disc edge
        const lightDot = makeMesh(`edge_light_${i}`, makeRoundedBox(0.04 * S, 0.04 * S, 0.04 * S, 0.01 * S, 1, 2.0), matLight, false);
        lightDot.position.set(Math.cos(angle) * L.radius * 0.96, 0.02 * S, Math.sin(angle) * L.radius * 0.96);
        ringPivot.add(lightDot);
    }
    trimGeo.dispose();

    // Top Cockpit Dome
    const cockpitBaseY = 0.35 * S;
    const domeGeo = makeLatheProfile([
        [L.coreRadius * 0.92, 0],
        [L.coreRadius * 0.80, L.domeH * 0.42],
        [L.coreRadius * 0.45, L.domeH * 0.82],
        [0, L.domeH]
    ], 24);
    const domeMesh = makeMesh('ufo_glass_dome', domeGeo, matDome);
    domeMesh.position.set(0, cockpitBaseY, 0);
    floatPivot.add(domeMesh);
    domeGeo.dispose();

    // Interior pilot seat & dashboard visible through the transparent dome
    const dashPanel = makeMesh('ufo_dashboard', makeRecessedPanel(L.coreRadius * 0.60, 0.14 * S, 0.14 * S, 0.02 * S, 0.03 * S, 0.01 * S), matTrim);
    dashPanel.position.set(0, cockpitBaseY + 0.10 * S, L.coreRadius * 0.25);
    dashPanel.rotation.x = -0.35;
    floatPivot.add(dashPanel);

    const seatGeo = makeRoundedBox(L.coreRadius * 0.42, 0.32 * S, L.coreRadius * 0.42, 0.02 * S, 2, 2.4);
    const seat = makeMesh('ufo_pilot_seat', bakeConvexEdgeHighlight(seatGeo), matMetal);
    seat.position.set(0, cockpitBaseY + 0.12 * S, -L.coreRadius * 0.15);
    floatPivot.add(seat);
    seatGeo.dispose();

    // Floating orbital rings (asymmetric dynamic mechanism)
    if (hasOrbiterRings) {
        const ringGeo = new THREE.TorusGeometry(L.radius * 1.15, 0.03 * S, 6, 32);
        ringGeo.rotateX(Math.PI * 0.5);
        const orbitalRing = makeMesh('ufo_orbital_ring', ringGeo, matMetal);
        orbitalRing.position.set(0, 0.22 * S, 0);
        
        const orbitPivot = mountPivotAtLocal('gear_pivot', floatPivot, [0, 0, 0], {
            role: 'rotary_mechanism', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -24 }
        });
        orbitPivot.add(orbitalRing);
        ringGeo.dispose();
    }

    addSocket('driver_seat', floatPivot, [0, cockpitBaseY + 0.25 * S, -L.coreRadius * 0.10], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(floatPivot, { name: 'col_saucer_body', type: 'sphere', parentNode: floatPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}