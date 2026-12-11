// Asset: pipe_whistle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted brass boatswain's pipe whistle with curved tapered gun, resonance buoy,
// beveled keel fin with anchor medallions, acoustic core, optional lanyard & display stand.

export const meta = {
    id: 'pipe_whistle',
    name: 'Brass Pipe Whistle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'signal_instrument', 'nautical_prop'],
    sceneTags: ['whistle', 'pipe', 'boatswain', 'brass', 'nautical', 'signal', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'silver_admiral', 'copper_steam'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pipeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.22, step: 0.06 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Brass Bosun Pipe',
            values: { colorway: 'royal_brass', accentColor: '', pipeLength: 1.0, hasDisplayStand: true, hasLanyard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Field Whistle',
            values: { colorway: 'silver_admiral', accentColor: '', pipeLength: 0.80, hasDisplayStand: false, hasLanyard: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Admiral Ceremonial Pipe',
            values: { colorway: 'royal_brass', accentColor: '', pipeLength: 1.22, hasDisplayStand: true, hasLanyard: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Resonant Night Signal',
            values: { colorway: 'copper_steam', accentColor: '#00E5FF', pipeLength: 1.06, hasDisplayStand: true, hasLanyard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Silver Deck Whistle',
            values: { colorway: 'silver_admiral', accentColor: '#FF9E2C', pipeLength: 0.94, hasDisplayStand: false, hasLanyard: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['nautical_brass_compass', 'vintage_captain_spyglass', 'signal_lantern_prop', 'wooden_sea_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'silver_admiral', 'copper_steam'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pipeLength = clamp(options.pipeLength, 0.80, 1.22, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pipeLength, hasDisplayStand, hasLanyard, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: colorway === 'royal_brass' ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_brass: {
            metal: '#D4A24C',
            dark: '#3D3834',
            enamel: '#2458A8',
            cord: '#23437D',
            wood: '#7A4C2A',
            glow: '#FF9E2C'
        },
        silver_admiral: {
            metal: '#C2CCD6',
            dark: '#353D47',
            enamel: '#C93B4B',
            cord: '#9E2B39',
            wood: '#5E3B24',
            glow: '#00E5FF'
        },
        copper_steam: {
            metal: '#CC784A',
            dark: '#3B3430',
            enamel: '#2E7D5B',
            cord: '#2A5C46',
            wood: '#6B4226',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pipeLen = 0.42 * S * pipeLength;
    const rBuoy = 0.056 * S;
    const plinthH = 0.036 * S;
    const cradleRise = 0.058 * S;
    const whistleBaseY = hasDisplayStand ? (plinthH + cradleRise) : 0;
    const buoyZ = pipeLen * 0.28;
    const buoyY = rBuoy + 0.010 * S;
    const mouthZ = -pipeLen * 0.46;
    const mouthY = rBuoy * 2.18;
    const keelThick = 0.016 * S;
    const keelRearZ = -pipeLen * 0.30;
    const keelFrontZ = buoyZ - rBuoy * 0.12;
    const shackleZ = keelRearZ - 0.016 * S;
    const shackleY = 0.022 * S;
    const fippleCoreZ = buoyZ + rBuoy * 0.06;
    const fippleCoreY = buoyY + rBuoy * 0.86;

    const L = strictLayout({
        S,
        pipeLen,
        rBuoy,
        rGunMouth: 0.017 * S,
        rGunMid: 0.0145 * S,
        rGunNeck: 0.020 * S,
        rShackle: 0.018 * S,
        rMedallion: 0.024 * S,
        rRivet: 0.0052 * S,
        plinthW: 0.175 * S,
        plinthD: pipeLen * 1.08,
        plinthH,
        cradleRise,
        whistleBaseY,
        buoyZ,
        buoyY,
        mouthZ,
        mouthY,
        keelThick,
        keelRearZ,
        keelFrontZ,
        shackleZ,
        shackleY,
        fippleCoreZ,
        fippleCoreY
    });

    const matMetal = makeMat('mat_pipe_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_pipe_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.46,
        metalness: 0.44,
        hdrMetalness: 0.76,
        microKind: 'knurled_grip'
    });
    const matEnamel = makeMat('mat_pipe_enamel', 'primary_surface', {
        color: pal.enamel,
        roughness: 0.18,
        metalness: 0.10,
        clearcoat: 0.55,
        clearcoatRoughness: 0.16
    });
    const matCore = makeMat('mat_acoustic_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.38 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.38,
        nightUseAccent: true
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matCord = makeMat('mat_lanyard_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const matCrestDecal = makeCanvasDecal('mat_keel_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;
        ctx.fillStyle = pal.enamel;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5D68A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.46);
        ctx.lineTo(cx, cy + r * 0.44);
        ctx.moveTo(cx - r * 0.28, cy - r * 0.16);
        ctx.lineTo(cx + r * 0.28, cy - r * 0.16);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.06, r * 0.42, 0.22 * Math.PI, 0.78 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.50, r * 0.10, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.18 });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#9C7532';
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F5D892';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOSUN PIPE', w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = '#C9A45C';
        ctx.font = '600 24px monospace';
        ctx.fillText('SIGNAL NO. 01', w * 0.5, h * 0.73, w - 72);
    }, { width: 512, height: 192, transparent: false, roughness: 0.30, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_metal) matByName.mat_pipe_metal.color.set(p.metal);
        if (matByName.mat_pipe_dark) matByName.mat_pipe_dark.color.set(p.dark);
        if (matByName.mat_pipe_enamel) matByName.mat_pipe_enamel.color.set(p.enamel);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_lanyard_cord) matByName.mat_lanyard_cord.color.set(p.cord);
        if (matByName.mat_acoustic_core) {
            matByName.mat_acoustic_core.color.set(g);
            setDayEmissive(matByName.mat_acoustic_core, g, 0.24);
            setNightEmissive(matByName.mat_acoustic_core, g, 1.38);
        }
    });

    const whistleGroup = makeGroup('pipe_whistle_body_group');
    whistleGroup.position.set(0, L.whistleBaseY, 0);
    animGroup.add(whistleGroup);

    // 1. Primary: Curved Tapered Blowpipe ("The Gun")
    const gunPts = [
        [0, L.mouthY, L.mouthZ],
        [0, L.mouthY - 0.008 * S, L.mouthZ + L.pipeLen * 0.16],
        [0, L.mouthY - 0.022 * S, L.mouthZ + L.pipeLen * 0.36],
        [0, L.buoyY + L.rBuoy * 0.52, L.buoyZ - L.rBuoy * 1.25],
        [0, L.buoyY + L.rBuoy * 0.38, L.buoyZ - L.rBuoy * 0.52]
    ];
    const gunRadii = [L.rGunMouth, L.rGunMid, L.rGunMid * 1.06, L.rGunNeck * 0.96, L.rGunNeck];
    const gunGeo = bakeConvexEdgeHighlight(makeTaperedTube(gunPts, gunRadii, 20, 14, { normalHint: [0, 1, 0] }));
    whistleGroup.add(markNamedPart(makeMesh('pipe_gun_tube', gunGeo, matMetal)));
    gunGeo.dispose();

    // Flared Mouthpiece Tip (mounted along -Z at mouth end)
    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S],
        [L.rGunMouth * 0.62, -0.028 * S],
        [L.rGunMouth * 1.26, -0.016 * S],
        [L.rGunMouth * 1.22, -0.004 * S],
        [L.rGunMouth * 1.06, 0.012 * S],
        [0, 0.012 * S]
    ], 14));
    const mouthMesh = markNamedPart(makeMesh('pipe_mouthpiece_tip', mouthGeo, matMetal));
    mouthMesh.position.set(0, L.mouthY, L.mouthZ);
    mouthMesh.rotation.x = Math.PI * 0.5;
    whistleGroup.add(mouthMesh);
    mouthGeo.dispose();

    // Dark Mouthpiece Bore Cap (recessed airway opening)
    const boreGeo = makeLatheProfile([
        [0, -0.029 * S],
        [L.rGunMouth * 0.50, -0.029 * S],
        [L.rGunMouth * 0.42, -0.016 * S],
        [0, -0.016 * S]
    ], 12);
    const boreMesh = makeMesh('pipe_mouth_bore', boreGeo, matDark);
    boreMesh.position.set(0, L.mouthY, L.mouthZ);
    boreMesh.rotation.x = Math.PI * 0.5;
    whistleGroup.add(boreMesh);
    boreGeo.dispose();

    // Knurled Ferrule Collar near Mouthpiece
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rGunMouth * 1.22, -0.014 * S],
        [L.rGunMouth * 1.30, -0.006 * S],
        [L.rGunMouth * 1.30, 0.006 * S],
        [L.rGunMouth * 1.22, 0.014 * S],
        [0, 0.014 * S]
    ], 14));
    const ferruleMesh = makeMesh('pipe_mouth_ferrule', ferruleGeo, matDark);
    ferruleMesh.position.set(0, L.mouthY - 0.006 * S, L.mouthZ + L.pipeLen * 0.13);
    ferruleMesh.rotation.x = Math.PI * 0.5 + 0.10;
    whistleGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    // Ribbed Mid-Barrel Grip Sleeve
    const midSleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [L.rGunMid * 1.24, -0.026 * S],
        [L.rGunMid * 1.34, -0.018 * S],
        [L.rGunMid * 1.28, 0],
        [L.rGunMid * 1.34, 0.018 * S],
        [L.rGunMid * 1.24, 0.026 * S],
        [0, 0.026 * S]
    ], 14));
    const midSleeveMesh = markNamedPart(makeMesh('pipe_mid_grip_band', midSleeveGeo, matDark));
    midSleeveMesh.position.set(0, L.mouthY - 0.020 * S, L.mouthZ + L.pipeLen * 0.34);
    midSleeveMesh.rotation.x = Math.PI * 0.5 + 0.16;
    whistleGroup.add(midSleeveMesh);
    midSleeveGeo.dispose();

    // Stepped Neck Collar Joining Gun to Buoy
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rGunNeck * 1.28, -0.016 * S],
        [L.rGunNeck * 1.38, -0.005 * S],
        [L.rGunNeck * 1.38, 0.008 * S],
        [L.rGunNeck * 1.22, 0.016 * S],
        [0, 0.016 * S]
    ], 14));
    const neckCollarMesh = makeMesh('pipe_buoy_collar', neckCollarGeo, matMetal);
    neckCollarMesh.position.set(0, L.buoyY + L.rBuoy * 0.44, L.buoyZ - L.rBuoy * 0.92);
    neckCollarMesh.rotation.x = Math.PI * 0.5 + 0.22;
    whistleGroup.add(neckCollarMesh);
    neckCollarGeo.dispose();

    // 2. Primary: Sculpted Resonance Chamber ("The Buoy")
    const buoyPts = [
        [0, -L.rBuoy * 1.06],
        [L.rBuoy * 0.46, -L.rBuoy * 0.96],
        [L.rBuoy * 0.88, -L.rBuoy * 0.58],
        [L.rBuoy * 1.02, -L.rBuoy * 0.08],
        [L.rBuoy * 0.98, L.rBuoy * 0.42],
        [L.rBuoy * 0.68, L.rBuoy * 0.84],
        [L.rBuoy * 0.28, L.rBuoy * 1.02],
        [0, L.rBuoy * 1.06]
    ];
    const buoyGeo = bakeConvexEdgeHighlight(makeLatheProfile(buoyPts, 20, [0.92, 1.0, 1.08]));
    const buoyMesh = markNamedPart(makeMesh('pipe_buoy_chamber', buoyGeo, matMetal));
    buoyMesh.position.set(0, L.buoyY, L.buoyZ);
    whistleGroup.add(buoyMesh);
    buoyGeo.dispose();

    // Equatorial Brass Trim Belt around Buoy
    const buoyBeltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBuoy * 0.96, -0.008 * S],
        [L.rBuoy * 1.08, -0.005 * S],
        [L.rBuoy * 1.08, 0.005 * S],
        [L.rBuoy * 0.96, 0.008 * S]
    ], 20, [0.92, 1.0, 1.08]));
    const buoyBeltMesh = makeMesh('pipe_buoy_equator_ring', buoyBeltGeo, matDark);
    buoyBeltMesh.position.set(0, L.buoyY, L.buoyZ);
    whistleGroup.add(buoyBeltMesh);
    buoyBeltGeo.dispose();

    // Front Nose Finial Cap on Buoy (+Z)
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [0.018 * S, -0.006 * S],
        [0.015 * S, 0.008 * S],
        [0.008 * S, 0.016 * S],
        [0, 0.018 * S]
    ], 12));
    const finialMesh = makeMesh('pipe_buoy_cap_finial', finialGeo, matMetal);
    finialMesh.position.set(0, L.buoyY, L.buoyZ + L.rBuoy * 1.04);
    finialMesh.rotation.x = Math.PI * 0.5;
    whistleGroup.add(finialMesh);
    finialGeo.dispose();

    // 3. Secondary: Fipple Sound Window & Acoustic Resonance Core
    const fippleHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.4));
    const fippleHousing = markNamedPart(makeMesh('pipe_fipple_housing', fippleHousingGeo, matMetal));
    fippleHousing.position.set(0, L.buoyY + L.rBuoy * 0.88, L.buoyZ + L.rBuoy * 0.06);
    whistleGroup.add(fippleHousing);
    fippleHousingGeo.dispose();

    const fippleRecessGeo = makeRecessedPanel(0.032 * S, 0.012 * S, 0.038 * S, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' });
    const fippleRecess = makeMesh('pipe_fipple_recess', fippleRecessGeo, matDark);
    fippleRecess.position.set(0, L.buoyY + L.rBuoy * 0.99, L.buoyZ + L.rBuoy * 0.06);
    whistleGroup.add(fippleRecess);
    fippleRecessGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', whistleGroup, [0, L.fippleCoreY + 0.006 * S, L.fippleCoreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });
    const coreGeo = makeLatheProfile([
        [0, -0.009 * S],
        [0.010 * S, -0.004 * S],
        [0.011 * S, 0.004 * S],
        [0, 0.009 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('pipe_acoustic_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    // 4. Primary: Sculpted Beveled Keel Fin ("The Keel")
    const keelPts = [
        [L.keelRearZ, 0.010 * S],
        [L.keelFrontZ, 0.010 * S],
        [L.buoyZ + L.rBuoy * 0.10, L.buoyY - L.rBuoy * 0.25],
        [L.buoyZ - L.rBuoy * 0.55, L.buoyY + L.rBuoy * 0.36],
        [L.mouthZ + L.pipeLen * 0.36, L.mouthY - 0.022 * S],
        [L.mouthZ + L.pipeLen * 0.16, L.mouthY - 0.008 * S],
        [L.keelRearZ - 0.008 * S, L.mouthY - 0.036 * S]
    ];
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keelPts, L.keelThick, 0.003 * S, {
        axis: 'x',
        cornerRadius: 0.006 * S,
        bevelSegments: 2
    }));
    const keelMesh = markNamedPart(makeMesh('pipe_keel_fin', keelGeo, matMetal));
    whistleGroup.add(keelMesh);
    keelGeo.dispose();

    // Weighted Brass Keel Foot Bar (flat bottom at y = 0 for rock-solid floor stance)
    const keelFootLen = (L.keelFrontZ - L.keelRearZ) + 0.018 * S;
    const keelFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.keelThick + 0.012 * S, 0.016 * S, keelFootLen, 0.004 * S, 2, 2.4));
    const keelFootMesh = makeMesh('pipe_keel_base_bar', keelFootGeo, matDark);
    keelFootMesh.position.set(0, 0.008 * S, (L.keelRearZ + L.keelFrontZ) * 0.5);
    whistleGroup.add(keelFootMesh);
    keelFootGeo.dispose();

    // Twin Raised Medallion Bezels + Circular Anchor Crest Decals on Both Keel Sides (+X / -X)
    const medZ = (L.keelRearZ + L.keelFrontZ) * 0.5 - 0.010 * S;
    const medY = L.buoyY * 0.86;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMedallion * 1.12, 0],
        [L.rMedallion * 1.12, 0.007 * S],
        [L.rMedallion * 0.94, 0.009 * S],
        [0, 0.008 * S]
    ], 16));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const bezel = makeMesh(`pipe_keel_medallion_${sideTag}`, bezelGeo, matMetal);
        bezel.position.set(sgn * (L.keelThick * 0.5 - 0.001 * S), medY, medZ);
        bezel.rotation.z = sgn * -Math.PI * 0.5;
        whistleGroup.add(bezel);
        mountSurfaceDecal(`pipe_crest_decal_${sideTag}`, bezel, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: whistleGroup
        });
    }
    bezelGeo.dispose();

    // 5. Tertiary: Chunky Brass Keel Rivets (3 per side)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetPositions = [
        [L.keelRearZ + 0.022 * S, L.buoyY * 0.52],
        [L.keelRearZ + 0.026 * S, L.buoyY * 1.24],
        [L.keelFrontZ - 0.018 * S, L.buoyY * 0.50]
    ];
    for (const [ri, [rz, ry]] of rivetPositions.entries()) {
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const riv = makeMesh(`pipe_keel_rivet_${sideTag}_${ri + 1}`, rivetGeo, matMetal);
            riv.position.set(sgn * (L.keelThick * 0.5 + 0.002 * S), ry, rz);
            riv.scale.set(0.55, 1.0, 1.0);
            whistleGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 6. Rear Shackle Lug & Forged Shackle Ring
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.005 * S, 2, 2.3));
    const lugMesh = makeMesh('pipe_shackle_lug', lugGeo, matDark);
    lugMesh.position.set(0, L.shackleY + 0.010 * S, L.keelRearZ - 0.006 * S);
    whistleGroup.add(lugMesh);
    lugGeo.dispose();

    const ringPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([0, L.shackleY + Math.sin(a) * L.rShackle, L.shackleZ - L.rShackle * 0.72 + Math.cos(a) * L.rShackle]);
    }
    const shackleRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0048 * S, 16, 8, { closed: true, normalHint: [1, 0, 0] }));
    whistleGroup.add(markNamedPart(makeMesh('pipe_shackle_ring', shackleRingGeo, matMetal)));
    shackleRingGeo.dispose();

    // 7. Structure Knob: Braided Lanyard Cord & Skinned Tassel Chain
    if (hasLanyard) {
        const tasselAnchorZ = L.shackleZ - L.rShackle * 1.55;
        const tasselAnchorY = L.shackleY;
        const tasselPivot = makeBonePivot('tassel_pivot', whistleGroup, [0, tasselAnchorY, tasselAnchorZ], {
            role: 'tassel_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-25, 25] }
        });

        const cordPts = [
            [0, 0, 0],
            [0.014 * S, -0.004 * S, -0.032 * S],
            [0.036 * S, -0.006 * S, -0.068 * S],
            [0.054 * S, -0.008 * S, -0.106 * S]
        ];
        const cordRig = makeSkinnedTube('pipe_lanyard_cord', cordPts, [0.0058 * S, 0.0054 * S, 0.0052 * S, 0.0062 * S], matCord, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            tubularSeg: 14,
            radialSeg: 8
        });

        // Brass Slider Bead & Tassel Bell attached to tipBone
        const sliderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S],
            [0.011 * S, -0.008 * S],
            [0.013 * S, 0],
            [0.011 * S, 0.008 * S],
            [0, 0.010 * S]
        ], 10));
        const sliderMesh = makeMesh('pipe_lanyard_bead', sliderGeo, matMetal);
        sliderMesh.position.set(0, 0, -0.008 * S);
        sliderMesh.rotation.x = Math.PI * 0.5;
        cordRig.bones[1].add(sliderMesh);
        sliderGeo.dispose();

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.010 * S, 0.002 * S],
            [0.014 * S, 0.014 * S],
            [0.017 * S, 0.032 * S],
            [0, 0.034 * S]
        ], 12));
        const bellMesh = markNamedPart(makeMesh('pipe_lanyard_tassel', bellGeo, matCord));
        bellMesh.position.set(cordRig.tipLocalPos[0], cordRig.tipLocalPos[1], cordRig.tipLocalPos[2]);
        bellMesh.rotation.x = -Math.PI * 0.5;
        cordRig.tipBone.add(bellMesh);
        bellGeo.dispose();
    }

    // 8. Structure Knob: Collector's Hardwood Display Stand & Brass Cradles
    if (hasDisplayStand) {
        const standGroup = makeGroup('pipe_display_stand_group');
        animGroup.add(standGroup);

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, 2.4, 0.94));
        const plinthMesh = markNamedPart(makeMesh('stand_walnut_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.plinthH * 0.5, -0.012 * S);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        // Brass Inset Top Trim Frame on Plinth
        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, 0.006 * S, L.plinthD * 0.90, 0.003 * S, 1, 2.4));
        const trimMesh = makeMesh('stand_brass_inlay', trimGeo, matMetal);
        trimMesh.position.set(0, L.plinthH + 0.002 * S, -0.012 * S);
        standGroup.add(trimMesh);
        trimGeo.dispose();

        // Front & Rear Brass Cradle Posts embracing the Keel Foot Bar
        const cradleZList = [L.keelRearZ + 0.035 * S, L.keelFrontZ - 0.030 * S];
        const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.015 * S, 0.010 * S],
            [0.009 * S, L.cradleRise * 0.55],
            [0.012 * S, L.cradleRise],
            [0, L.cradleRise]
        ], 12));
        const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.keelThick + 0.026 * S, 0.018 * S, 0.024 * S, 0.004 * S, 2, 2.3));
        for (const [ci, cz] of cradleZList.entries()) {
            const post = makeMesh(`stand_cradle_post_${ci + 1}`, postGeo, matMetal);
            post.position.set(0, L.plinthH - 0.004 * S, cz);
            standGroup.add(post);

            const fork = makeMesh(`stand_cradle_saddle_${ci + 1}`, forkGeo, matDark);
            fork.position.set(0, L.whistleBaseY + 0.002 * S, cz);
            standGroup.add(fork);
        }
        postGeo.dispose();
        forkGeo.dispose();

        // Brass Nameplate Plaque mounted on +X side face of Plinth (visible in front-3/4 hero camera)
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.plinthH * 0.68, L.plinthD * 0.42, 0.002 * S, 1, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('stand_brass_nameplate', plaqueGeo, matMetal));
        plaqueMesh.position.set(L.plinthW * 0.5 + 0.001 * S, L.plinthH * 0.5, -0.012 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [L.plinthD * 0.38, L.plinthH * 0.56], {
            face: '+x',
            surfaceOffset: 0.0045 * S,
            parent: standGroup
        });

        // 4 Corner Brass Pad Feet under Plinth
        const footGeo = makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.016 * S, 0.008 * S],
            [0, 0.008 * S]
        ], 10);
        for (const [fi, [fx, fz]] of [
            [1, [L.plinthW * 0.38, L.plinthD * 0.40 - 0.012 * S]],
            [2, [-L.plinthW * 0.38, L.plinthD * 0.40 - 0.012 * S]],
            [3, [L.plinthW * 0.38, -L.plinthD * 0.40 - 0.012 * S]],
            [4, [-L.plinthW * 0.38, -L.plinthD * 0.40 - 0.012 * S]]
        ]) {
            const foot = makeMesh(`stand_corner_foot_${fi}`, footGeo, matDark);
            foot.position.set(fx, -0.004 * S, fz);
            standGroup.add(foot);
        }
        footGeo.dispose();

        addAutoCollider(standGroup, { name: 'col_whistle_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // Standard Sockets & Primary Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.whistleBaseY + L.buoyY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_sound_emit', whistleGroup, [0, L.fippleCoreY + 0.018 * S, L.fippleCoreZ], [-Math.PI * 0.5, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });
    addAutoCollider(whistleGroup, { name: 'col_pipe_whistle', type: 'box', parentNode: animGroup, layer: 'pickup' });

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