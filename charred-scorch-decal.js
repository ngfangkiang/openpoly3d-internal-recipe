// Asset: charred_scorch_decal | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'charred_scorch_decal',
    name: 'Charred Scorch Decal',
    pack: 'destructible_debris',
    archetype: 'vfx_signifier',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'decal_impact', 'night_beacon'],
    sceneTags: ['vfx', 'scorch', 'charred', 'explosion', 'debris', 'burnt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_ember', options: ['molten_ember', 'toxic_corrosion', 'plasma_burn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.9, min: 0.6, max: 1.4, step: 0.2 },
        rockCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 10, step: 2 },
        hasSmokePlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Molten Scorch Mark', values: { colorway: 'molten_ember', accentColor: '', radius: 0.9, rockCount: 6, hasSmokePlume: true, nightMode: false } },
        compact_min: { label: 'Minor Blast Burn', values: { colorway: 'molten_ember', accentColor: '', radius: 0.6, rockCount: 4, hasSmokePlume: false, nightMode: false } },
        grand_max: { label: 'Devastating Meteor Crater', values: { colorway: 'molten_ember', accentColor: '', radius: 1.4, rockCount: 10, hasSmokePlume: true, nightMode: false } },
        night_or_state: { label: 'Glowing Night Vent', values: { colorway: 'molten_ember', accentColor: '#FF5500', radius: 1.0, rockCount: 8, hasSmokePlume: true, nightMode: true } },
        alt_silhouette: { label: 'Corrosive Plasma Acid', values: { colorway: 'toxic_corrosion', accentColor: '#39FF14', radius: 1.1, rockCount: 6, hasSmokePlume: false, nightMode: false } }
    },
    relatedAssets: ['broken_concrete_barrier', 'rubble_debris_pile', 'smoldering_wreckage', 'impact_dust_wave'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_ember', 'toxic_corrosion', 'plasma_burn'], 'molten_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.6, 1.4, 0.9);
    const rockCount = clampInt(options.rockCount, 4, 10, 6);
    const hasSmokePlume = options.hasSmokePlume !== undefined ? Boolean(options.hasSmokePlume) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, rockCount, hasSmokePlume, nightMode });

    const PALETTES = {
        molten_ember: { ramp: ['#FFFFFF', '#FF8800', '#CC2200', '#1C0603'], glow: '#FF4400', ash: '#1F1F24' },
        toxic_corrosion: { ramp: ['#FFFFFF', '#AAFF00', '#008822', '#031405'], glow: '#39FF14', ash: '#151C17' },
        plasma_burn: { ramp: ['#FFFFFF', '#00FFFF', '#0044FF', '#08031A'], glow: '#00D9FF', ash: '#1A1C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.molten_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        craterInnerR: radius * 0.45,
        craterOuterR: radius * 0.95,
        smokeH: radius * 1.55,
        emberY: radius * 0.015
    });

    const texEmber = makeVfxAlphaGradient('scorch_fracture', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texSmoke = makeVfxAlphaGradient('rising_smoke', { size: 128, wrap: 'repeat', steps: 4, colorRamp: ['#3A3A42', '#212124', '#0D0D10', '#000000'] });

    const matCraterBase = makeMat('mat_crater_base', 'stone_mineral', { color: pal.ash, roughness: 0.92, metalness: 0.10 });
    const matRockDebris = makeMat('mat_rock_debris', 'stone_mineral', { color: '#121214', roughness: 0.88, metalness: 0.15 });
    
    const matEmberRift = makeMat('mat_ember_rift', 'emissive_core', {
        color: '#FFFFFF', map: texEmber, alphaTest: 0.25, side: THREE.DoubleSide,
        roughness: 0.45, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 1.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 1.0, nightEmissive: glowHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    const matSmokeVfx = makeMat('mat_smoke_vfx', 'emissive_core', {
        color: '#444448', map: texSmoke, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.85, metalness: 0.0, transparent: true, opacity: 0.42,
        emissive: '#111115', emissiveIntensity: 0.15
    });

    registerMaterialEffect(matEmberRift, { scrollUV: [0.08, 0.03], pulseHz: 0.95, pulseAmpRange: [0.82, 1.25] });
    registerMaterialEffect(matSmokeVfx, { scrollUV: [0, -0.45], pulseHz: 0.5, pulseAmpRange: [0.90, 1.10] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crater_base) matByName.mat_crater_base.color.set(p.ash);
        if (matByName.mat_ember_rift) {
            setDayEmissive(matByName.mat_ember_rift, g, 1.0);
            setNightEmissive(matByName.mat_ember_rift, g, 2.0);
        }
    });

    // 1. Solid Crater Base (Asymmetric impact look)
    const baseGeo = makeLatheProfile([
        [0, 0], 
        [L.craterOuterR * 1.05, 0], 
        [L.craterOuterR * 1.02, 0.015], 
        [L.craterInnerR * 1.02, 0.025], 
        [L.craterInnerR * 0.75, -0.018], 
        [0, -0.022]
    ], 20);
    const craterBase = markNamedPart(makeMesh('scorch_crater_base', baseGeo, matCraterBase));
    animGroup.add(craterBase);
    baseGeo.dispose();

    // 2. Ember Rifts / Fractures Overlay
    const riftPivot = markNamedPart(mountPivotAtLocal('ember_rift_pivot', animGroup, [0, L.emberY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 1.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const riftDiscGeo = new THREE.RingGeometry(0, L.craterInnerR * 0.92, 24);
    riftDiscGeo.rotateX(-Math.PI * 0.5);
    const riftMesh = makeMesh('scorch_fracture_disc', riftDiscGeo, matEmberRift, false);
    riftMesh.userData.allowFloat = true;
    riftPivot.add(riftMesh);
    riftDiscGeo.dispose();

    // 3. Scattered Sharp Rock Debris
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.065 * L.R, 0)));
    for (let i = 0; i < rockCount; i++) {
        const angle = (i / rockCount) * Math.PI * 2 + (Math.sin(i) * 0.28);
        const rockRad = L.craterInnerR * 0.95 + (Math.cos(i) * 0.12 * L.R);
        const rock = makeMesh(`charred_rock_debris_${i + 1}`, rockGeo, matRockDebris);
        
        rock.position.set(Math.cos(angle) * rockRad, 0.01, Math.sin(angle) * rockRad);
        rock.rotation.set(
            (Math.sin(i * 2.1) * 0.35) + 0.1, 
            angle + (Math.cos(i) * 1.2), 
            (Math.cos(i * 1.4) * 0.25)
        );
        rock.userData.allowFloat = true;
        craterBase.add(rock);
    }
    rockGeo.dispose();

    // 4. Autonomous Rising Smoke Plume (optional)
    if (hasSmokePlume) {
        const smokePivot = markNamedPart(mountPivotAtLocal('smoke_plume_pivot', animGroup, [0, 0.02, 0], {
            role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.02, 0.02] },
            idleMotion: { spinRpm: -4, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.45 }
        }));
        
        const smokeConeGeo = new THREE.ConeGeometry(L.craterInnerR * 0.72, L.smokeH, 8, 3, true);
        smokeConeGeo.translate(0, L.smokeH * 0.48, 0);
        const smokeMesh = makeMesh('rising_smoke_mesh', smokeConeGeo, matSmokeVfx, false);
        smokeMesh.userData.allowFloat = true;
        smokePivot.add(smokeMesh);
        smokeConeGeo.dispose();
    }

    addSocket('impact_origin', animGroup, [0, 0.015, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scorch_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}