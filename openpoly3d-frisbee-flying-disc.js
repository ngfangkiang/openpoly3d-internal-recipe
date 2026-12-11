// Asset: openpoly3d_frisbee_flying_disc | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'openpoly3d_frisbee_flying_disc',
    name: 'OpenPoly3D Frisbee Flying Disc',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'flying_disc', 'frisbee', 'toy', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 45, elevationDeg: 30, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discRadius: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.02 },
        hasThrusterCore: { type: 'boolean', group: 'structure', default: true },
        hasRibbedGrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Runic Aerodisk', values: { rarity: 'epic', accentColor: '', discRadius: 0.28, hasThrusterCore: true, hasRibbedGrip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Discus', values: { rarity: 'rare', accentColor: '', discRadius: 0.22, hasThrusterCore: false, hasRibbedGrip: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Vortex Saucer', values: { rarity: 'legendary', accentColor: '', discRadius: 0.34, hasThrusterCore: true, hasRibbedGrip: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Solar Core', values: { rarity: 'epic', accentColor: '#00E5FF', discRadius: 0.28, hasThrusterCore: true, hasRibbedGrip: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chrono Ring-Discus', values: { rarity: 'legendary', accentColor: '#FF9E2C', discRadius: 0.30, hasThrusterCore: false, hasRibbedGrip: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_runic_broadhead_arrow', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discRadius = clamp(options.discRadius, 0.22, 0.34, 0.28);
    const hasThrusterCore = options.hasThrusterCore !== undefined ? Boolean(options.hasThrusterCore) : true;
    const hasRibbedGrip = options.hasRibbedGrip !== undefined ? Boolean(options.hasRibbedGrip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, discRadius, hasThrusterCore, hasRibbedGrip, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { disc: '#2F6FD6', trim: '# EEF5FB', core: '#3A414A', glow: '#2F81F7' },
        epic: { disc: '#C93B4B', trim: '#FFF6E5', core: '#D4A24C', glow: '#00E5FF' },
        legendary: { disc: '#2E6F40', trim: '#FFF2D6', core: '#E6B84C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: discRadius * S,
        thick: 0.035 * S,
        rCore: discRadius * 0.42 * S,
        rInner: discRadius * 0.82 * S
    });

    // materials using the standard 10 slots
    const matMainDisc = makeMat('mat_disc_primary', 'primary_surface', { color: pal.disc, roughness: 0.45, metalness: 0.04, surfaceFinish: 'satin', aoAxis: 'radial_y' });
    const matTrim = makeMat('mat_disc_trim', 'secondary_trim', { color: pal.trim, roughness: 0.32, metalness: 0.15, aoAxis: 'radial_y' });
    const matCoreMetal = makeMat('mat_disc_core', 'metal_hardware', { color: pal.core, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matGlow = makeMat('mat_disc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_disc_primary) matByName.mat_disc_primary.color.set(p.disc);
        if (matByName.mat_disc_trim) matByName.mat_disc_trim.color.set(p.trim);
        if (matByName.mat_disc_core) matByName.mat_disc_core.color.set(p.core);
        if (matByName.mat_disc_glow) {
            matByName.mat_disc_glow.color.set(g);
            setDayEmissive(matByName.mat_disc_glow, g, 0.35);
            setNightEmissive(matByName.mat_disc_glow, g, 1.80);
        }
    });

    // Spin Pivot (Flight spin axis aligns on Z, flat disc lies in XY, rotates around Z)
    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 120, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Stage 1: Main Aerodynamic Outer Shell (Lathe profile for curved aerodynamic profile)
    // The disc is aligned flat against XY (lathe maps profile around central Y axis, then we rotate to lay along Z flight axis)
    const discPoints = [
        [0, -L.thick * 0.15],
        [L.rCore * 0.80, -L.thick * 0.15],
        [L.rCore, -L.thick * 0.35],
        [L.rInner, -L.thick * 0.40],
        [L.rOuter * 0.94, -L.thick * 0.50],
        [L.rOuter, -L.thick * 0.10],
        [L.rOuter * 0.98, L.thick * 0.35],
        [L.rOuter * 0.90, L.thick * 0.50],
        [L.rInner, L.thick * 0.40],
        [L.rCore, L.thick * 0.30],
        [0, L.thick * 0.15]
    ];
    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile(discPoints, 24));
    discGeo.rotateX(Math.PI * 0.5); // align flat to XY, flight heading +Z
    const mainDiscMesh = markNamedPart(makeMesh('disc_aerodynamic_body', discGeo, matMainDisc));
    spinPivot.add(mainDiscMesh);
    discGeo.dispose();

    // Stage 2: Aerodynamic Trim & Air Vents on Upper Surface
    const trimRingGeo = makeLatheProfile([
        [L.rInner, L.thick * 0.30],
        [L.rOuter * 0.92, L.thick * 0.35],
        [L.rOuter * 0.94, L.thick * 0.42],
        [L.rInner, L.thick * 0.41],
        [L.rInner, L.thick * 0.30]
    ], 20);
    trimRingGeo.rotateX(Math.PI * 0.5);
    const trimRing = markNamedPart(makeMesh('disc_outer_trim_ring', trimRingGeo, matTrim));
    spinPivot.add(trimRing);
    trimRingGeo.dispose();

    // Recessed Vents/Speed slots on the outer perimeter (8 slotted bays)
    const ventGeo = makeRecessedPanel(0.024 * S, 0.055 * S, 0.008 * S, 0.003 * S, 0.006 * S, 0.002 * S);
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const vent = makeMesh(`disc_air_vent_${i + 1}`, ventGeo, matTrim);
        const radius = L.rInner * 1.05;
        vent.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, L.thick * 0.38);
        vent.rotation.set(0, 0, angle + Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    // Stage 3: Grip Detailing (Outer ribbed pattern or smooth groove)
    if (hasRibbedGrip) {
        const gripPts = [];
        for (let k = 0; k <= 36; k++) {
            const t = k / 36;
            const ang = t * Math.PI * 2;
            const radius = L.rOuter * 0.94;
            // wavy rib profile on the under/outer side
            const zOffset = -L.thick * 0.20 + Math.sin(t * Math.PI * 36) * 0.003 * S;
            gripPts.push([Math.cos(ang) * radius, Math.sin(ang) * radius, zOffset]);
        }
        const gripGeo = makeTaperedTube(gripPts, 0.004 * S, 36, 6, { profile: 'round' });
        spinPivot.add(markNamedPart(makeMesh('disc_outer_ribbed_grip', gripGeo, matTrim)));
        gripGeo.dispose();
    }

    // Decal Branding UI
    const matBranding = makeCanvasDecal('mat_disc_branding', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RAPID DISK', w * 0.5, h * 0.40, w * 0.8);
        ctx2d.font = '14px sans-serif';
        ctx2d.fillText('MODEL V1.0', w * 0.5, h * 0.65, w * 0.8);
    }, { width: 128, height: 128, roughness: 0.40, metalness: 0.10, transparent: true });

    // Mount branding decal flat on upper center face
    const decalMesh = mountSurfaceDecal('disc_logo_decal', mainDiscMesh, matBranding, [L.rCore * 1.5, L.rCore * 1.5], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: spinPivot
    });

    // Stage 4: Thruster Vent & Energy Core (Center Pivot)
    if (hasThrusterCore) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -45, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        // Center glow core
        const coreDomeGeo = makeLatheProfile([
            [0, -L.thick * 0.10],
            [L.rCore * 0.35, -L.thick * 0.10],
            [L.rCore * 0.40, L.thick * 0.10],
            [L.rCore * 0.20, L.thick * 0.18],
            [0, L.thick * 0.20]
        ], 12);
        coreDomeGeo.rotateX(Math.PI * 0.5);
        const coreDome = makeMesh('disc_glow_dome', coreDomeGeo, matGlow, false);
        corePivot.add(coreDome);
        coreDomeGeo.dispose();

        // Surrounding power Ring (Metallic brackets)
        const ringGeo = new THREE.TorusGeometry(L.rCore * 0.70, 0.012 * S, 8, 16);
        const coreRing = makeMesh('disc_energy_ring_hardware', ringGeo, matCoreMetal, true);
        coreRing.position.set(0, 0, L.thick * 0.12);
        corePivot.add(coreRing);
        ringGeo.dispose();

        // Shard nodes projecting thrust trails
        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0));
        for (let i = 0; i < 4; i++) {
            const angle = (i / 4) * Math.PI * 2;
            const shard = makeMesh(`disc_thrust_node_${i + 1}`, shardGeo, matGlow, false);
            shard.position.set(Math.cos(angle) * L.rCore * 0.70, Math.sin(angle) * L.rCore * 0.70, L.thick * 0.15);
            corePivot.add(shard);
        }
        shardGeo.dispose();
    }

    // Sockets for hit and trailing VFX particles
    addSocket('nose_hit', animGroup, [0, 0, L.rOuter], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -L.rOuter], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    // Capsule boundaries for physics / cursor select
    addAutoCollider(animGroup, { name: 'col_frisbee_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}