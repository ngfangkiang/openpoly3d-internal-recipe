// Asset: brass_boiler_aether_dirigible | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-root fuselage_pivot
// Sculpted ribbed dirigible envelope, mahogany-brass gondola, aether boiler core & spinning brass props.

export const meta = {
    id: 'brass_boiler_aether_dirigible',
    name: 'Brass-Boiler Aether-Dirigible Airship',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flying_airship', 'openable_hatch'],
    sceneTags: ['airship', 'dirigible', 'steampunk', 'brass', 'boiler', 'aether', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_brass', options: ['imperial_brass', 'copper_crimson', 'obsidian_aether'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        envelopeLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.6, step: 0.3 },
        hasSidePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Brass Flagship', values: { colorway: 'imperial_brass', accentColor: '', envelopeLength: 5.6, hasSidePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crimson Scout Skiff', values: { colorway: 'copper_crimson', accentColor: '', envelopeLength: 4.8, hasSidePods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Dreadnought Open', values: { colorway: 'imperial_brass', accentColor: '', envelopeLength: 6.6, hasSidePods: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Obsidian Night Patrol', values: { colorway: 'obsidian_aether', accentColor: '#00E5FF', envelopeLength: 6.0, hasSidePods: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Courier Dirigible', values: { colorway: 'copper_crimson', accentColor: '#FF9E2C', envelopeLength: 5.4, hasSidePods: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: [
        'steampunk_clockwork_mooring_tower',
        'brass_aether_sky_skiff',
        'clockwork_steam_automaton',
        'aether_pressure_refuel_station'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'copper_crimson', 'obsidian_aether'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const envelopeLength = clamp(options.envelopeLength, 4.8, 6.6, 5.6);
    const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, envelopeLength, hasSidePods, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_brass: { env: '#EDE3CE', envStripe: '#8B2635', brass: '#D4A24C', copper: '#B86B43', wood: '#7B4B2A', iron: '#3A414A', aether: '#00E5FF', lamp: '#FFB347' },
        copper_crimson: { env: '#9E2A3B', envStripe: '#E2C285', brass: '#C98A4B', copper: '#D4A24C', wood: '#5A3A22', iron: '#30363E', aether: '#FF9E2C', lamp: '#FFE08A' },
        obsidian_aether: { env: '#353C47', envStripe: '#D4A24C', brass: '#C79B4B', copper: '#7D6A58', wood: '#4A3728', iron: '#232830', aether: '#00E5FF', lamp: '#7DF9FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const aetherHex = resolveHex(accentColor, pal.aether);

    const L = strictLayout({
        S,
        envelopeLen: envelopeLength * S,
        halfEnv: envelopeLength * 0.5 * S,
        rEnv: 1.06 * S,
        envCenterY: 3.24 * S,
        skidHalfW: 0.72 * S,
        skidY: 0.06 * S,
        skidLen: 2.30 * S,
        gondolaLen: 2.60 * S,
        gondolaHalfW: 0.68 * S,
        gondolaKeelY: 0.36 * S,
        gondolaDeckY: 0.94 * S,
        wheelhouseRoofY: 1.58 * S,
        rBoiler: 0.34 * S,
        boilerLen: 0.98 * S,
        boilerY: 1.18 * S,
        boilerZ: -0.34 * S,
        rSternProp: 0.36 * S,
        podX: 1.48 * S,
        podY: 1.62 * S,
        podZ: -0.14 * S,
        rPod: 0.20 * S,
        rPodProp: 0.30 * S,
        hasSidePods: hasSidePods ? 1 : 0
    });

    const evalEnvR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t <= 0.001 || t >= 0.999) return 0;
        return L.rEnv * Math.pow(Math.sin(Math.PI * t), 0.72) * (0.86 + 0.22 * t);
    };

    const matEnv = makeMat('mat_dirigible_envelope', 'cloth_accent', { color: pal.env, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle' });
    const matEnvStripe = makeMat('mat_dirigible_stripe', 'cloth_accent', { color: pal.envStripe, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_dirigible_brass', 'primary_surface', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle' });
    const matCopper = makeMat('mat_dirigible_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matWood = makeMat('mat_dirigible_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matIron = makeMat('mat_dirigible_iron', 'secondary_trim', { color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal' });
    const matGlass = makeMat('mat_dirigible_glass', 'glass_clear', { color: '#9BD9F2', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matAether = makeMat('mat_aether_core', 'emissive_core', {
        color: aetherHex, roughness: 0.14, metalness: 0.06,
        emissive: aetherHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: aetherHex, dayEmissiveIntensity: 0.45,
        nightEmissive: aetherHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLamp = makeMat('mat_brass_lamp', 'emissive_core', {
        color: pal.lamp, roughness: 0.16, metalness: 0.05,
        emissive: pal.lamp, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.lamp, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.lamp, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.16, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2EE68B', roughness: 0.16, metalness: 0.05,
        emissive: '#2EE68B', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#2EE68B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE68B', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matCrestDecal = makeCanvasDecal('mat_env_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.envStripe;
        ctx.fillRect(16, h * 0.36, w - 32, h * 0.28);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, h * 0.38, w - 40, h * 0.24);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = '#232830';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 46px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AETHER IX', w * 0.5, h * 0.5, w * 0.42);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.15, transparent: true });

    const matGaugeDecal = makeCanvasDecal('mat_boiler_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#F7EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#3A414A';
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2A2F36';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#2A2F36';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.52, r * 0.9);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.58, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.08, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const ax = rHex(applied.accentColor, p.aether);
        if (matByName.mat_dirigible_envelope) matByName.mat_dirigible_envelope.color.set(p.env);
        if (matByName.mat_dirigible_stripe) matByName.mat_dirigible_stripe.color.set(p.envStripe);
        if (matByName.mat_dirigible_brass) matByName.mat_dirigible_brass.color.set(p.brass);
        if (matByName.mat_dirigible_copper) matByName.mat_dirigible_copper.color.set(p.copper);
        if (matByName.mat_dirigible_wood) matByName.mat_dirigible_wood.color.set(p.wood);
        if (matByName.mat_dirigible_iron) matByName.mat_dirigible_iron.color.set(p.iron);
        if (matByName.mat_aether_core) {
            matByName.mat_aether_core.color.set(ax);
            setDayEmissive(matByName.mat_aether_core, ax, 0.45);
            setNightEmissive(matByName.mat_aether_core, ax, 1.65);
        }
        if (matByName.mat_brass_lamp) {
            matByName.mat_brass_lamp.color.set(p.lamp);
            setDayEmissive(matByName.mat_brass_lamp, p.lamp, 0.25);
            setNightEmissive(matByName.mat_brass_lamp, p.lamp, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. TWIN RIVETED LANDING SKIDS
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidPts = [
            [sgn * L.skidHalfW, L.skidY + 0.16 * S, -L.skidLen * 0.52],
            [sgn * L.skidHalfW, L.skidY, -L.skidLen * 0.36],
            [sgn * L.skidHalfW, L.skidY, L.skidLen * 0.36],
            [sgn * L.skidHalfW, L.skidY + 0.20 * S, L.skidLen * 0.54]
        ];
        const skidGeo = makeTaperedTube(skidPts, [0.045 * S, 0.056 * S, 0.056 * S, 0.042 * S], lodSeg(14, 10), 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0] });
        fuselagePivot.add(makeMesh(`landing_skid_${tag}`, skidGeo, matIron));
        skidGeo.dispose();

        for (const [idx, zPos] of [-0.72 * S, 0.68 * S].entries()) {
            makeStrutBetween(
                `skid_strut_${tag}_${idx}`,
                [sgn * L.skidHalfW, L.skidY + 0.02 * S, zPos],
                [sgn * L.gondolaHalfW * 0.68, L.gondolaKeelY + 0.14 * S, zPos * 0.92],
                [0.036 * S, 0.042 * S], matBrass, { embed: 0.03 * S, radialSeg: 8, parent: fuselagePivot }
            );
        }
    }
    makeStrutBetween('skid_crossbar_f', [-L.skidHalfW, L.skidY + 0.09 * S, 0.62 * S], [L.skidHalfW, L.skidY + 0.09 * S, 0.62 * S], 0.028 * S, matIron, { embed: 0.03 * S, radialSeg: 8, parent: fuselagePivot });
    makeStrutBetween('skid_crossbar_r', [-L.skidHalfW, L.skidY + 0.09 * S, -0.66 * S], [L.skidHalfW, L.skidY + 0.09 * S, -0.66 * S], 0.028 * S, matIron, { embed: 0.03 * S, radialSeg: 8, parent: fuselagePivot });

    // 2. MAHOGANY & BRASS GONDOLA HULL
    const hullProfile = [
        [-0.38, -0.34], [-0.88, -0.18], [-1.0, 0.24], [-0.96, 0.42],
        [0.96, 0.42], [1.0, 0.24], [0.88, -0.18], [0.38, -0.34]
    ];
    const hullPts = [
        [0, L.gondolaKeelY + 0.34 * S, -1.24 * S],
        [0, L.gondolaKeelY + 0.28 * S, -0.82 * S],
        [0, L.gondolaKeelY + 0.26 * S, 0.0],
        [0, L.gondolaKeelY + 0.28 * S, 0.88 * S],
        [0, L.gondolaKeelY + 0.38 * S, 1.36 * S]
    ];
    const hullStations = [
        { t: 0.0, profile: hullProfile, scaleX: 0.48 * S, scaleY: 0.46 * S },
        { t: 0.22, profile: hullProfile, scaleX: L.gondolaHalfW * 0.96, scaleY: 0.72 * S },
        { t: 0.55, profile: hullProfile, scaleX: L.gondolaHalfW, scaleY: 0.76 * S },
        { t: 0.82, profile: hullProfile, scaleX: L.gondolaHalfW * 0.84, scaleY: 0.70 * S },
        { t: 1.0, profile: hullProfile, scaleX: 0.16 * S, scaleY: 0.34 * S }
    ];
    const hullGeo = makeLoftSurface(hullPts, hullStations, { tubularSeg: lodSeg(18, 12), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    fuselagePivot.add(markNamedPart(makeMesh('gondola_timber_hull', hullGeo, matWood)));
    hullGeo.dispose();

    const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 2.38 * S, 0.025 * S, 2, 2.4));
    const keelMesh = makeMesh('gondola_brass_keel', keelGeo, matBrass);
    keelMesh.position.set(0, L.gondolaKeelY + 0.05 * S, 0.02 * S);
    fuselagePivot.add(keelMesh);
    keelGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaHalfW * 1.84, 0.08 * S, 2.18 * S, 0.02 * S, 2, 2.4));
    const deckMesh = makeMesh('gondola_main_deck', deckGeo, matWood);
    deckMesh.position.set(0, L.gondolaDeckY - 0.02 * S, -0.02 * S);
    fuselagePivot.add(deckMesh);
    deckGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [
            [sgn * L.gondolaHalfW * 0.54, L.gondolaDeckY + 0.03 * S, -1.16 * S],
            [sgn * L.gondolaHalfW * 0.98, L.gondolaDeckY + 0.03 * S, -0.68 * S],
            [sgn * L.gondolaHalfW * 1.01, L.gondolaDeckY + 0.03 * S, 0.24 * S],
            [sgn * L.gondolaHalfW * 0.86, L.gondolaDeckY + 0.04 * S, 0.86 * S],
            [sgn * 0.18 * S, L.gondolaDeckY + 0.08 * S, 1.32 * S]
        ];
        const railGeo = makeTaperedTube(railPts, 0.034 * S, lodSeg(14, 10), 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        fuselagePivot.add(makeMesh(`gondola_gunwale_${tag}`, railGeo, matBrass));
        railGeo.dispose();

        for (const zPort of [-0.62 * S, -0.18 * S, 0.34 * S]) {
            const bezelGeo = new THREE.TorusGeometry(0.085 * S, 0.018 * S, 6, 12);
            bezelGeo.rotateY(Math.PI * 0.5);
            const bezel = makeMesh(`porthole_bezel_${tag}_${Math.round((zPort / S) * 10)}`, bezelGeo, matBrass);
            bezel.position.set(sgn * (L.gondolaHalfW * 0.96), L.gondolaDeckY - 0.22 * S, zPort);
            fuselagePivot.add(bezel);
            bezelGeo.dispose();

            const paneGeo = new THREE.CylinderGeometry(0.072 * S, 0.072 * S, 0.02 * S, 10);
            paneGeo.rotateZ(Math.PI * 0.5);
            const pane = makeMesh(`porthole_glass_${tag}_${Math.round((zPort / S) * 10)}`, paneGeo, matLamp, false);
            pane.position.set(sgn * (L.gondolaHalfW * 0.95), L.gondolaDeckY - 0.22 * S, zPort);
            fuselagePivot.add(pane);
            paneGeo.dispose();
        }
    }

    // 3. OPEN-PILLAR 3-SIDED GLAZED WHEELHOUSE (FORWARD GONDOLA)
    const whFrontZ = 1.02 * S;
    const whRearZ = 0.24 * S;
    const whHalfW = 0.54 * S;
    const whBaseY = L.gondolaDeckY + 0.02 * S;

    const whParapetGeo = bakeConvexEdgeHighlight(makeRoundedBox(whHalfW * 2.02, 0.20 * S, whFrontZ - whRearZ + 0.06 * S, 0.02 * S, 2, 2.5));
    const whParapet = makeMesh('wheelhouse_parapet', whParapetGeo, matWood);
    whParapet.position.set(0, whBaseY + 0.09 * S, (whFrontZ + whRearZ) * 0.5);
    fuselagePivot.add(whParapet);
    whParapetGeo.dispose();

    const whRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(whHalfW * 2.18, 0.09 * S, (whFrontZ - whRearZ) + 0.22 * S, 0.028 * S, 2, 2.3));
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', whRoofGeo, matBrass));
    whRoof.position.set(0, L.wheelhouseRoofY, (whFrontZ + whRearZ) * 0.5);
    fuselagePivot.add(whRoof);
    whRoofGeo.dispose();

    const pillarCoords = [
        [-whHalfW * 0.94, whFrontZ - 0.03 * S], [whHalfW * 0.94, whFrontZ - 0.03 * S],
        [-whHalfW * 0.94, whRearZ + 0.03 * S], [whHalfW * 0.94, whRearZ + 0.03 * S],
        [0, whFrontZ - 0.02 * S]
    ];
    for (const [idx, [px, pz]] of pillarCoords.entries()) {
        makeStrutBetween(
            `wheelhouse_pillar_${idx}`,
            [px, whBaseY + 0.14 * S, pz],
            [px * 0.96, L.wheelhouseRoofY - 0.02 * S, pz],
            0.026 * S, matBrass, { embed: 0.025 * S, radialSeg: 8, parent: fuselagePivot }
        );
    }

    const whGlassH = L.wheelhouseRoofY - (whBaseY + 0.18 * S) - 0.02 * S;
    const whGlassY = whBaseY + 0.18 * S + whGlassH * 0.5;
    const frontGlassGeo = makeRoundedBox(whHalfW * 1.84, whGlassH, 0.022 * S, 0.006 * S, 1, 2.6);
    const frontGlass = makeMesh('wheelhouse_glass_front', frontGlassGeo, matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, whGlassY, whFrontZ - 0.03 * S);
    fuselagePivot.add(frontGlass);
    frontGlassGeo.dispose();

    const sideGlassGeo = makeRoundedBox(0.022 * S, whGlassH, (whFrontZ - whRearZ) * 0.88, 0.006 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const sg = makeMesh(`wheelhouse_glass_${sgn > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        sg.userData.aoOccluder = false;
        sg.position.set(sgn * whHalfW * 0.94, whGlassY, (whFrontZ + whRearZ) * 0.5);
        fuselagePivot.add(sg);
    }
    sideGlassGeo.dispose();

    // Captain's bench, binnacle & articulated brass helm wheel inside wheelhouse
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.30 * S, 0.03 * S, 2, 2.4));
    const seatMesh = makeMesh('captain_helm_seat', seatGeo, matWood);
    seatMesh.position.set(0, whBaseY + 0.17 * S, 0.44 * S);
    fuselagePivot.add(seatMesh);
    seatGeo.dispose();

    const binnacleGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.08 * S, 0.28 * S], [0.11 * S, 0.34 * S], [0, 0.36 * S]], 12);
    const binnacle = makeMesh('helm_binnacle', binnacleGeo, matBrass);
    binnacle.position.set(0, whBaseY + 0.08 * S, 0.80 * S);
    fuselagePivot.add(binnacle);
    binnacleGeo.dispose();

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', fuselagePivot, [0, whBaseY + 0.38 * S, 0.72 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmRimGeo = new THREE.TorusGeometry(0.14 * S, 0.018 * S, 6, 14);
    helmPivot.add(makeMesh('helm_wheel_rim', helmRimGeo, matWood));
    helmRimGeo.dispose();
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${i}`, [0, 0, 0], [Math.cos(a) * 0.17 * S, Math.sin(a) * 0.17 * S, 0], 0.011 * S, matBrass, { embed: 0.01 * S, radialSeg: 6, parent: helmPivot });
    }

    // 4. HERO BRASS BOILER & AETHER FURNACE CORE (MID-AFT GONDOLA)
    const boilerGeo = makeLatheProfile([
        [0, -L.boilerLen * 0.54],
        [L.rBoiler * 0.62, -L.boilerLen * 0.52],
        [L.rBoiler * 0.96, -L.boilerLen * 0.42],
        [L.rBoiler, -L.boilerLen * 0.34],
        [L.rBoiler, L.boilerLen * 0.34],
        [L.rBoiler * 0.96, L.boilerLen * 0.42],
        [L.rBoiler * 0.62, L.boilerLen * 0.52],
        [0, L.boilerLen * 0.54]
    ], lodSeg(18, 14));
    boilerGeo.rotateX(Math.PI * 0.5);
    const boilerMesh = markNamedPart(makeMesh('brass_boiler_drum', boilerGeo, matBrass));
    boilerMesh.position.set(0, L.boilerY, L.boilerZ);
    fuselagePivot.add(boilerMesh);
    boilerGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBoiler + 0.012 * S, 0.022 * S, 6, lodSeg(18, 12));
    for (const [idx, zOff] of [-0.30 * S, 0.0, 0.30 * S].entries()) {
        const band = makeMesh(`boiler_rivet_band_${idx}`, bandGeo, matCopper);
        band.position.set(0, L.boilerY, L.boilerZ + zOff);
        fuselagePivot.add(band);
    }
    bandGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBoiler * 2.15, 0.24 * S, 0.12 * S, 0.02 * S, 2, 2.5));
    for (const [idx, zOff] of [-0.28 * S, 0.28 * S].entries()) {
        const cradle = makeMesh(`boiler_cradle_${idx}`, cradleGeo, matIron);
        cradle.position.set(0, L.gondolaDeckY + 0.09 * S, L.boilerZ + zOff);
        fuselagePivot.add(cradle);
    }
    cradleGeo.dispose();

    // Glowing Aether Core + side pressure sight-tubes + circular gauge decals
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', fuselagePivot, [0, L.boilerY, L.boilerZ], {
        role: 'energy_core', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    }));
    const coreCrystalGeo = makeLatheProfile([[0, -0.16 * S], [0.14 * S, -0.06 * S], [0.16 * S, 0], [0.14 * S, 0.06 * S], [0, 0.16 * S]], 10);
    coreCrystalGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('aether_furnace_crystal', coreCrystalGeo, matAether, false));
    coreCrystalGeo.dispose();

    const sightTubeGeo = makeLatheProfile([[0, -0.26 * S], [0.044 * S, -0.26 * S], [0.044 * S, 0.26 * S], [0, 0.26 * S]], 10);
    sightTubeGeo.rotateX(Math.PI * 0.5);
    const gaugeBodyGeo = makeLatheProfile([[0, -0.03 * S], [0.11 * S, -0.03 * S], [0.11 * S, 0.035 * S], [0.095 * S, 0.042 * S], [0, 0.042 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const st = makeMesh(`aether_sight_tube_${tag}`, sightTubeGeo, matAether, false);
        st.position.set(sgn * (L.rBoiler + 0.02 * S), L.boilerY + 0.04 * S, L.boilerZ);
        fuselagePivot.add(st);

        const gMesh = makeMesh(`boiler_pressure_gauge_${tag}`, gaugeBodyGeo, matCopper);
        gMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        gMesh.position.set(sgn * (L.rBoiler + 0.025 * S), L.boilerY + 0.14 * S, L.boilerZ + 0.26 * S);
        fuselagePivot.add(gMesh);
        mountSurfaceDecal(`decal_boiler_gauge_${tag}`, gMesh, matGaugeDecal, [0.17 * S, 0.17 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.006 * S, parent: fuselagePivot
        });
    }
    sightTubeGeo.dispose();
    gaugeBodyGeo.dispose();

    // Central Aether Lift Conduit pipe rising from boiler into envelope ventral valve
    const conduitGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.08 * S], [0.085 * S, 0.10 * S],
        [0.085 * S, 0.44 * S], [0.115 * S, 0.46 * S], [0.115 * S, 0.54 * S],
        [0.085 * S, 0.56 * S], [0.085 * S, 0.92 * S], [0.14 * S, 0.96 * S], [0, 0.98 * S]
    ], 14);
    const conduitMesh = makeMesh('aether_lift_conduit', conduitGeo, matCopper);
    conduitMesh.position.set(0, L.boilerY + L.rBoiler * 0.82, L.boilerZ + 0.06 * S);
    fuselagePivot.add(conduitMesh);
    conduitGeo.dispose();

    // Twin flared brass smokestacks
    const stackGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.058 * S, 0.36 * S], [0.095 * S, 0.46 * S],
        [0.072 * S, 0.48 * S], [0, 0.44 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`boiler_smokestack_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matIron);
        stack.position.set(sgn * 0.24 * S, L.boilerY + L.rBoiler * 0.72, L.boilerZ - 0.30 * S);
        stack.rotation.set(-0.22, 0, -sgn * 0.16);
        fuselagePivot.add(stack);
    }
    stackGeo.dispose();

    // HERO ASYMMETRY #1 (Port +X): Tall Brass Steam Whistle & External Refuel Manifold
    const whistleGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.036 * S, 0.28 * S], [0.064 * S, 0.34 * S],
        [0.052 * S, 0.46 * S], [0, 0.48 * S]
    ], 10);
    const whistle = makeMesh('port_steam_whistle', whistleGeo, matBrass);
    whistle.position.set(0.32 * S, L.boilerY + L.rBoiler * 0.65, L.boilerZ + 0.18 * S);
    fuselagePivot.add(whistle);
    whistleGeo.dispose();

    const manifoldPts = [
        [0.34 * S, L.boilerY - 0.08 * S, L.boilerZ + 0.14 * S],
        [0.58 * S, L.boilerY - 0.12 * S, L.boilerZ + 0.10 * S],
        [0.64 * S, L.gondolaDeckY + 0.08 * S, L.boilerZ - 0.18 * S]
    ];
    const manifoldGeo = makeTaperedTube(manifoldPts, 0.032 * S, 10, 8);
    fuselagePivot.add(makeMesh('port_aether_manifold', manifoldGeo, matCopper));
    manifoldGeo.dispose();

    // HERO ASYMMETRY #2 (Starboard -X): Bow Brass Mooring Winch & Anchor Davit
    const davitPts = [
        [-0.44 * S, L.gondolaDeckY + 0.02 * S, 1.06 * S],
        [-0.58 * S, L.gondolaDeckY + 0.34 * S, 1.18 * S],
        [-0.70 * S, L.gondolaDeckY + 0.26 * S, 1.24 * S]
    ];
    const davitGeo = makeTaperedTube(davitPts, [0.032 * S, 0.028 * S, 0.022 * S], 10, 8);
    fuselagePivot.add(makeMesh('starboard_anchor_davit', davitGeo, matIron));
    davitGeo.dispose();

    const anchorShaftGeo = makeRoundedBox(0.04 * S, 0.32 * S, 0.04 * S, 0.01 * S, 1, 2.4);
    const anchorShaft = makeMesh('starboard_anchor_shank', anchorShaftGeo, matBrass);
    anchorShaft.position.set(-0.70 * S, L.gondolaDeckY + 0.08 * S, 1.24 * S);
    fuselagePivot.add(anchorShaft);
    anchorShaftGeo.dispose();

    const anchorFlukeGeo = new THREE.TorusGeometry(0.11 * S, 0.022 * S, 6, 10, Math.PI);
    anchorFlukeGeo.rotateZ(Math.PI);
    const anchorFluke = makeMesh('starboard_anchor_fluke', anchorFlukeGeo, matBrass);
    anchorFluke.position.set(-0.70 * S, L.gondolaDeckY + 0.03 * S, 1.24 * S);
    fuselagePivot.add(anchorFluke);
    anchorFlukeGeo.dispose();

    // 5. ARTICULATED STERN BOARDING HATCH & RECESSED VESTIBULE
    const hatchW = 0.56 * S;
    const hatchH = 0.44 * S;
    const hatchRecess = makeMesh('stern_hatch_vestibule', makeRecessedPanel(hatchW + 0.12 * S, hatchH + 0.10 * S, 0.18 * S, 0.055 * S, 0.14 * S, 0.012 * S, { face: '-z' }), matIron);
    hatchRecess.position.set(0, L.gondolaDeckY - 0.12 * S, -1.08 * S);
    fuselagePivot.add(hatchRecess);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', fuselagePivot, [0, L.gondolaDeckY - 0.34 * S, -1.17 * S], {
        role: 'door_hinge', axes: ['x'], limitsDeg: { x: [0, 72] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [openAmount * (68 * Math.PI / 180), 0, 0] });
    const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.05 * S, 0.014 * S, 2, 2.5));
    const hatchDoor = makeMesh('stern_boarding_ramp', hatchDoorGeo, matBrass);
    hatchDoor.position.set(0, hatchH * 0.5, -0.02 * S);
    hatchOffset.add(hatchDoor);
    hatchDoorGeo.dispose();

    // 6. STERN MAIN BRASS PROPELLER
    const sternPodGeo = makeLatheProfile([[0, -0.18 * S], [0.13 * S, -0.14 * S], [0.15 * S, 0.12 * S], [0, 0.16 * S]], 12);
    sternPodGeo.rotateX(Math.PI * 0.5);
    const sternPod = makeMesh('stern_gearbox_cone', sternPodGeo, matCopper);
    sternPod.position.set(0, L.boilerY - 0.06 * S, -1.16 * S);
    fuselagePivot.add(sternPod);
    sternPodGeo.dispose();

    const rotorSternPivot = markNamedPart(mountPivotAtLocal('rotor_stern_pivot', fuselagePivot, [0, L.boilerY - 0.06 * S, -1.34 * S], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 44, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([[0, -0.12 * S], [0.065 * S, -0.04 * S], [0.075 * S, 0.06 * S], [0, 0.08 * S]], 10);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorSternPivot.add(makeMesh('stern_prop_spinner', spinnerGeo, matBrass));
    spinnerGeo.dispose();

    const bladePts = [[0, 0.04 * S, 0], [0, L.rSternProp, 0]];
    const bladeGeo = makeLoftSurface(bladePts, [
        { t: 0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.075 * S, twistDeg: 26 },
        { t: 1, profile: 'airfoil', thickness: 0.012 * S, chord: 0.095 * S, twistDeg: 10 }
    ], { tubularSeg: 6, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });
    for (let i = 0; i < 4; i++) {
        const bGroup = makeGroup(`stern_blade_arm_${i}`);
        bGroup.rotation.z = (i / 4) * Math.PI * 2;
        bGroup.add(makeMesh(`stern_prop_blade_${i}`, bladeGeo, matBrass));
        rotorSternPivot.add(bGroup);
    }
    bladeGeo.dispose();

    // 7. BOW SEARCHLIGHT & NAVIGATION LANTERNS
    const lampBezel = makeMesh('bow_searchlight_bezel', makeRecessedPanel(0.24 * S, 0.24 * S, 0.14 * S, 0.032 * S, 0.06 * S, 0.012 * S, { face: '+z' }), matBrass);
    lampBezel.position.set(0, L.gondolaDeckY + 0.06 * S, 1.32 * S);
    const lampLensGeo = new THREE.SphereGeometry(0.082 * S, 10, 8);
    lampLensGeo.scale(1, 1, 0.45);
    const lampLens = makeMesh('bow_searchlight_lens', lampLensGeo, matLamp, false);
    lampLens.position.set(0, L.gondolaDeckY + 0.06 * S, 1.37 * S);
    fuselagePivot.add(lampBezel, lampLens);
    lampLensGeo.dispose();

    const navGeo = new THREE.SphereGeometry(0.048 * S, 8, 8);
    for (const sgn of [-1, 1]) {
        const nl = makeMesh(`nav_lantern_${sgn > 0 ? 'l' : 'r'}`, navGeo, sgn > 0 ? matNavPort : matNavStbd, false);
        nl.position.set(sgn * (L.gondolaHalfW + 0.04 * S), L.gondolaDeckY + 0.10 * S, 0.72 * S);
        fuselagePivot.add(nl);
    }
    navGeo.dispose();

    // 8. DIRIGIBLE GAS ENVELOPE, BRASS HOOPS, KEEL SPINE & HERALDIC LIVERY
    const envSegs = 24;
    const envPairs = [];
    for (let i = 0; i <= envSegs; i++) {
        const u = i / envSegs;
        const y = -L.halfEnv + u * L.envelopeLen;
        envPairs.push([evalEnvR(u), y]);
    }
    const envGeo = makeLatheProfile(envPairs, lodSeg(22, 16));
    envGeo.rotateX(Math.PI * 0.5);
    const envMesh = markNamedPart(makeMesh('dirigible_gas_envelope', envGeo, matEnv));
    envMesh.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(envMesh);
    envGeo.dispose();

    // 5 Circumferential brass structural hoops conforming to envelope radius
    for (const [idx, u] of [0.18, 0.34, 0.52, 0.68, 0.84].entries()) {
        const rHere = evalEnvR(u);
        const zHere = -L.halfEnv + u * L.envelopeLen;
        const hoopGeo = new THREE.TorusGeometry(rHere + 0.008 * S, 0.028 * S, 6, lodSeg(24, 16));
        const hoop = makeMesh(`envelope_brass_hoop_${idx}`, hoopGeo, idx === 2 ? matCopper : matBrass);
        hoop.position.set(0, L.envCenterY, zHere);
        fuselagePivot.add(hoop);
        hoopGeo.dispose();
    }

    // Longitudinal equator brass rub-strakes
    for (const sgn of [-1, 1]) {
        const strakePts = [];
        for (let i = 1; i <= 9; i++) {
            const u = 0.08 + (i / 10) * 0.84;
            strakePts.push([sgn * (evalEnvR(u) + 0.012 * S), L.envCenterY, -L.halfEnv + u * L.envelopeLen]);
        }
        const strakeGeo = makeTaperedTube(strakePts, 0.026 * S, lodSeg(16, 10), 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        fuselagePivot.add(makeMesh(`envelope_strake_${sgn > 0 ? 'l' : 'r'}`, strakeGeo, matBrass));
        strakeGeo.dispose();
    }

    // Nose mooring finial cap + tail cap
    const noseCapGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0.02 * S], [0.18 * S, 0.14 * S], [0.06 * S, 0.30 * S],
        [0.02 * S, 0.44 * S], [0, 0.46 * S]
    ], 12);
    noseCapGeo.rotateX(Math.PI * 0.5);
    const noseCap = makeMesh('envelope_nose_finial', noseCapGeo, matBrass);
    noseCap.position.set(0, L.envCenterY, L.halfEnv - 0.12 * S);
    fuselagePivot.add(noseCap);
    noseCapGeo.dispose();

    // Ventral armored brass keel spine under envelope (receives rigging struts cleanly)
    const envSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, L.envelopeLen * 0.54, 0.03 * S, 2, 2.4));
    const envSpine = markNamedPart(makeMesh('envelope_ventral_spine', envSpineGeo, matBrass));
    envSpine.position.set(0, L.envCenterY - L.rEnv + 0.06 * S, 0.08 * S);
    fuselagePivot.add(envSpine);
    envSpineGeo.dispose();

    // Heraldic livery crests on both flanks of the envelope
    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`decal_env_crest_${sgn > 0 ? 'l' : 'r'}`, envMesh, matCrestDecal, [1.28 * S, 0.52 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.010 * S, conformToSurface: 'auto',
            offsetUV: [0.18 * S, 0.02 * S], parent: fuselagePivot
        });
    }

    // 9. RIGGING SUSPENSION CAGE (GONDOLA <-> ENVELOPE VENTRAL SPINE)
    const rigPairs = [
        [0.64 * S, L.gondolaDeckY + 0.04 * S, 0.86 * S, 0.22 * S, L.envCenterY - L.rEnv + 0.08 * S, 1.18 * S],
        [0.66 * S, L.gondolaDeckY + 0.04 * S, 0.22 * S, 0.22 * S, L.envCenterY - L.rEnv + 0.06 * S, 0.36 * S],
        [0.66 * S, L.gondolaDeckY + 0.04 * S, -0.44 * S, 0.22 * S, L.envCenterY - L.rEnv + 0.06 * S, -0.46 * S],
        [0.54 * S, L.gondolaDeckY + 0.04 * S, -1.02 * S, 0.20 * S, L.envCenterY - L.rEnv + 0.12 * S, -1.16 * S]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, [x0, y0, z0, x1, y1, z1]] of rigPairs.entries()) {
            makeStrutBetween(
                `rigging_strut_${tag}_${idx}`,
                [sgn * x0, y0, z0], [sgn * x1, y1, z1],
                0.028 * S, matBrass, { embed: 0.035 * S, radialSeg: 8, parent: fuselagePivot }
            );
        }
    }

    // 10. TAIL EMPENNAGE FINS + ARTICULATED RUDDER & ELEVATORS
    const finMidZ = -L.halfEnv + L.envelopeLen * 0.14;
    const rFinBase = evalEnvR(0.14);
    const finRootChord = 0.96 * S;
    const finTipChord = 0.54 * S;
    const finTrailZ = finMidZ - finRootChord * 0.44;

    const vFinPts = [
        [0, L.envCenterY + rFinBase * 0.48, finMidZ],
        [0, L.envCenterY + L.rEnv * 1.14, finMidZ - 0.16 * S]
    ];
    const vFinGeo = makeLoftSurface(vFinPts, [
        { t: 0, profile: 'airfoil', thickness: 0.085 * S, chord: finRootChord },
        { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: finTipChord }
    ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    fuselagePivot.add(markNamedPart(makeMesh('tail_fin_dorsal', vFinGeo, matEnvStripe)));
    vFinGeo.dispose();

    const vVentPts = [
        [0, L.envCenterY - rFinBase * 0.48, finMidZ],
        [0, L.envCenterY - L.rEnv * 0.92, finMidZ - 0.14 * S]
    ];
    const vVentGeo = makeLoftSurface(vVentPts, [
        { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: finRootChord * 0.92 },
        { t: 1, profile: 'airfoil', thickness: 0.04 * S, chord: finTipChord * 0.88 }
    ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    fuselagePivot.add(makeMesh('tail_fin_ventral', vVentGeo, matEnvStripe));
    vVentGeo.dispose();

    // Articulated Rudder
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.envCenterY + 0.10 * S, finTrailZ], {
        role: 'flight_rudder', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_trim_offset', { rot: [0, openAmount * 0.28, 0] });
    const rudderPts2D = [[0, -0.78 * S], [0, 0.96 * S], [-0.34 * S, 0.82 * S], [-0.36 * S, -0.66 * S]];
    const rudderGeo = makeBeveledExtrude(rudderPts2D, 0.046 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.04 * S });
    rudderOffset.add(makeMesh('tail_rudder_blade', rudderGeo, matBrass));
    rudderGeo.dispose();

    // Horizontal Stabilizers & Articulated Elevators
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hFinPts = [
            [sgn * rFinBase * 0.48, L.envCenterY, finMidZ],
            [sgn * L.rEnv * 1.18, L.envCenterY, finMidZ - 0.14 * S]
        ];
        const hFinGeo = makeLoftSurface(hFinPts, [
            { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: finRootChord * 0.94 },
            { t: 1, profile: 'airfoil', thickness: 0.04 * S, chord: finTipChord * 0.90 }
        ], { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        fuselagePivot.add(makeMesh(`tail_stab_${tag}`, hFinGeo, matEnvStripe));
        hFinGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${tag}_pivot`, fuselagePivot, [sgn * (rFinBase * 0.52 + 0.44 * S), L.envCenterY, finTrailZ], {
            role: 'flight_elevator', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const elevOffset = makeOffsetGroup(elevPivot, `elevator_${tag}_offset`, { rot: [-openAmount * 0.22, 0, 0] });
        const elevGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.044 * S, 0.26 * S, 0.012 * S, 2, 2.5));
        const elevMesh = makeMesh(`tail_elevator_${tag}`, elevGeo, matBrass);
        elevMesh.position.set(0, 0, -0.12 * S);
        elevOffset.add(elevMesh);
        elevGeo.dispose();
    }

    // 11. OPTIONAL OUTBOARD TWIN AETHER PROPULSION NACELLES (STRUCTURE KNOB)
    if (hasSidePods) {
        const podBodyGeo = makeLatheProfile([
            [0, -0.50 * S], [L.rPod * 0.56, -0.44 * S], [L.rPod, -0.18 * S],
            [L.rPod * 1.04, 0.16 * S], [L.rPod * 0.84, 0.40 * S], [L.rPod * 0.52, 0.46 * S], [0, 0.48 * S]
        ], 14);
        podBodyGeo.rotateX(Math.PI * 0.5);

        const podGlowGeo = new THREE.TorusGeometry(L.rPod * 1.03, 0.022 * S, 6, 14);
        const podBladeGeo = makeLoftSurface([[0, 0.03 * S, 0], [0, L.rPodProp, 0]], [
            { t: 0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.062 * S, twistDeg: 24 },
            { t: 1, profile: 'airfoil', thickness: 0.010 * S, chord: 0.078 * S, twistDeg: 10 }
        ], { tubularSeg: 5, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `pod_pylon_low_${tag}`,
                [sgn * L.gondolaHalfW * 0.90, L.gondolaDeckY + 0.08 * S, L.podZ + 0.16 * S],
                [sgn * L.podX, L.podY - 0.04 * S, L.podZ + 0.10 * S],
                0.034 * S, matBrass, { embed: 0.035 * S, radialSeg: 8, parent: fuselagePivot }
            );
            makeStrutBetween(
                `pod_pylon_hi_${tag}`,
                [sgn * 0.24 * S, L.envCenterY - L.rEnv + 0.08 * S, L.podZ - 0.08 * S],
                [sgn * L.podX, L.podY + 0.06 * S, L.podZ - 0.06 * S],
                0.030 * S, matIron, { embed: 0.035 * S, radialSeg: 8, parent: fuselagePivot }
            );

            const podMesh = markNamedPart(makeMesh(`engine_pod_${tag}`, podBodyGeo, matCopper));
            podMesh.position.set(sgn * L.podX, L.podY, L.podZ);
            fuselagePivot.add(podMesh);

            const podRing = makeMesh(`engine_pod_aether_ring_${tag}`, podGlowGeo, matAether, false);
            podRing.position.set(sgn * L.podX, L.podY, L.podZ + 0.06 * S);
            fuselagePivot.add(podRing);

            const podRotor = markNamedPart(mountPivotAtLocal(`rotor_pod_${tag}_pivot`, fuselagePivot, [sgn * L.podX, L.podY, L.podZ - 0.52 * S], {
                role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 58, spinAxis: 'z' }
            }));
            const hubGeo = new THREE.SphereGeometry(0.056 * S, 10, 8);
            podRotor.add(makeMesh(`pod_prop_hub_${tag}`, hubGeo, matBrass));
            hubGeo.dispose();
            for (let i = 0; i < 3; i++) {
                const arm = makeGroup(`pod_${tag}_blade_arm_${i}`);
                arm.rotation.z = (i / 3) * Math.PI * 2;
                arm.add(makeMesh(`pod_prop_blade_${tag}_${i}`, podBladeGeo, matBrass));
                podRotor.add(arm);
            }
        }
        podBodyGeo.dispose();
        podGlowGeo.dispose();
        podBladeGeo.dispose();
    }

    // 12. SOCKETS & ANALYTICAL COLLIDERS
    addSocket('driver_seat', fuselagePivot, [0, whBaseY + 0.34 * S, 0.46 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [0, L.boilerY - 0.06 * S, -1.44 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    if (hasSidePods) {
        addSocket('thruster_fx_2', fuselagePivot, [L.podX, L.podY, L.podZ - 0.60 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        addSocket('thruster_fx_3', fuselagePivot, [-L.podX, L.podY, L.podZ - 0.60 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    addSocket('pipe_port_1', fuselagePivot, [0.68 * S, L.gondolaDeckY + 0.08 * S, L.boilerZ - 0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_gondola_hull', type: 'box', parentNode: fuselagePivot,
        center: [0, 0.84 * S, 0.02 * S], halfExtents: [L.skidHalfW + 0.10 * S, 0.80 * S, 1.38 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_dirigible_envelope', type: 'box', parentNode: fuselagePivot,
        center: [0, L.envCenterY, 0], halfExtents: [L.rEnv * 1.02, L.rEnv * 1.02, L.halfEnv], layer: 'vehicle'
    });
    addCollider({
        name: 'col_tail_empennage', type: 'box', parentNode: fuselagePivot,
        center: [0, L.envCenterY + 0.08 * S, finMidZ - 0.16 * S], halfExtents: [L.rEnv * 1.18, L.rEnv * 1.05, 0.62 * S], layer: 'vehicle'
    });

    const cabinClearance = Number((L.envCenterY - L.rEnv - L.wheelhouseRoofY).toFixed(4));
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.envelopeLen.toFixed(4)),
            cabinClearance
        }
    });
}