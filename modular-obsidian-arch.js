// Asset: modular_obsidian_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (architectural_wall_arch) | Rig: static_diorama | Grid: 2.000m locked

export const meta = {
    id: 'modular_obsidian_arch',
    name: 'Modular Obsidian Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['dungeon', 'obsidian', 'volcanic', 'arch', 'modular', 'fantasy', 'rune'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'volcanic_obsidian', options: ['volcanic_obsidian', 'void_amethyst', 'ashen_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archStyle: { type: 'select', group: 'structure', default: 'pointed_gothic', options: ['pointed_gothic', 'stepped_monolith'] },
        hasRuneBraziers: { type: 'boolean', group: 'structure', default: true },
        hasCrownSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Rune Arch',
            values: { colorway: 'volcanic_obsidian', accentColor: '', wallHeight: 3.0, archStyle: 'pointed_gothic', hasRuneBraziers: true, hasCrownSpikes: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Basalt Passage',
            values: { colorway: 'ashen_basalt', accentColor: '', wallHeight: 2.6, archStyle: 'stepped_monolith', hasRuneBraziers: false, hasCrownSpikes: false, nightMode: false }
        },
        grand_max: {
            label: 'Citadel Spire Arch',
            values: { colorway: 'volcanic_obsidian', accentColor: '', wallHeight: 3.4, archStyle: 'pointed_gothic', hasRuneBraziers: true, hasCrownSpikes: true, nightMode: false }
        },
        night_or_state: {
            label: 'Ember Night Portal',
            values: { colorway: 'volcanic_obsidian', accentColor: '#FF5A1F', wallHeight: 3.0, archStyle: 'pointed_gothic', hasRuneBraziers: true, hasCrownSpikes: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Void Monolith Arch',
            values: { colorway: 'void_amethyst', accentColor: '#C84BFF', wallHeight: 3.2, archStyle: 'stepped_monolith', hasRuneBraziers: true, hasCrownSpikes: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_obsidian_wall', 'modular_obsidian_pillar', 'obsidian_rune_brazier', 'obsidian_portcullis_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['volcanic_obsidian', 'void_amethyst', 'ashen_basalt'], 'volcanic_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archStyle = pick(options.archStyle, ['pointed_gothic', 'stepped_monolith'], 'pointed_gothic');
    const hasRuneBraziers = options.hasRuneBraziers !== undefined ? Boolean(options.hasRuneBraziers) : true;
    const hasCrownSpikes = options.hasCrownSpikes !== undefined ? Boolean(options.hasCrownSpikes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archStyle, hasRuneBraziers, hasCrownSpikes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        volcanic_obsidian: { basalt: '#2E323C', obsidian: '#191C26', trim: '#252936', metal: '#7D6344', rune: '#FF6A1A' },
        void_amethyst: { basalt: '#312E42', obsidian: '#1A162A', trim: '#29243B', metal: '#6E748A', rune: '#C84BFF' },
        ashen_basalt: { basalt: '#50555F', obsidian: '#252932', trim: '#3B404A', metal: '#555C68', rune: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.volcanic_obsidian;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        archW: 1.12,
        pierW: 0.44,
        dadoH: 0.42,
        corniceH: 0.22,
        springY: 1.46,
        archCrownY: 2.04,
        pilasterW: 0.14,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBasalt = makeMat('mat_obs_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.03,
        aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_obs_glass', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.14,
        clearcoat: 0.45, clearcoatRoughness: 0.22, surfaceFinish: 'satin',
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_obs_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.78, metalness: 0.06,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_obs_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRune = makeMat('mat_obs_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.38,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_obs_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeRect(w * 0.14, h * 0.10, w * 0.72, h * 0.80);
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.20);
        ctx.lineTo(w * 0.50, h * 0.80);
        ctx.moveTo(w * 0.50, h * 0.28);
        ctx.lineTo(w * 0.72, h * 0.46);
        ctx.lineTo(w * 0.50, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.46);
        ctx.closePath();
        ctx.moveTo(w * 0.34, h * 0.72);
        ctx.lineTo(w * 0.66, h * 0.72);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.24, metalness: 0.08, alphaTest: 0.25,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.volcanic_obsidian;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_obs_basalt) matByName.mat_obs_basalt.color.set(p.basalt);
        if (matByName.mat_obs_glass) matByName.mat_obs_glass.color.set(p.obsidian);
        if (matByName.mat_obs_trim) matByName.mat_obs_trim.color.set(p.trim);
        if (matByName.mat_obs_metal) matByName.mat_obs_metal.color.set(p.metal);
        if (matByName.mat_obs_rune) {
            matByName.mat_obs_rune.color.set(r);
            setDayEmissive(matByName.mat_obs_rune, r, 0.38);
            setNightEmissive(matByName.mat_obs_rune, r, 1.65);
        }
        if (matByName.mat_obs_rune_decal) {
            setDayEmissive(matByName.mat_obs_rune_decal, r, 0.25);
            setNightEmissive(matByName.mat_obs_rune_decal, r, 1.35);
        }
    });

    // 1. Primary 2.000m Mating Piers & Header (strictly flat X at x = ±1.000m)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.016, L.dadoH, L.wallD + 0.068, 0.014, 1, 2.6));
    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.036, 0.064, L.wallD + 0.092, 0.012, 1, 2.6));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.springY - L.dadoH + 0.04, L.wallD + 0.056, 0.014, 1, 2.6));
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.048, 0.10, L.wallD + 0.092, 0.014, 1, 2.6));
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.28, 0.026, 0.008, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matBasalt));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matObsidian));
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        dadoCap.position.set(pierX - sgn * 0.010, L.dadoH + 0.032, 0);
        animGroup.add(dadoCap);

        const pilX = sgn * (L.archW * 0.5 + L.pilasterW * 0.5 - 0.006);
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matObsidian));
        pil.position.set(pilX, L.dadoH + (L.springY - L.dadoH) * 0.5, 0);
        animGroup.add(pil);

        const impost = markNamedPart(makeMesh(`wall_impost_${tag}`, impostGeo, matObsidian));
        impost.position.set(pilX + sgn * 0.008, L.springY + 0.02, 0);
        animGroup.add(impost);

        const clampBand = makeMesh(`pilaster_band_${tag}`, makeRoundedBox(L.pilasterW + 0.022, 0.052, L.wallD + 0.072, 0.008, 1, 2.8), matMetal);
        clampBand.position.set(pilX, L.dadoH + (L.springY - L.dadoH) * 0.52, 0);
        animGroup.add(clampBand);

        for (const zSgn of [1, -1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const plaque = makeMesh(`rune_plaque_${tag}_${zTag}`, plaqueGeo, matObsidian);
            plaque.position.set(sgn * 0.82, 1.06, zSgn * (L.wallD * 0.5 + 0.013));
            animGroup.add(plaque);
            mountSurfaceDecal(`rune_sigil_${tag}_${zTag}`, plaque, matRuneDecal, [0.14, 0.22], {
                face: zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    impostGeo.dispose();
    plaqueGeo.dispose();

    const headerH = pierH - L.archCrownY;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.archW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matBasalt));
    headerMesh.position.set(0, L.archCrownY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    // 2. Arch Spandrel Infills & Sculpted Voussoirs (Pointed Gothic vs Stepped Monolith)
    const halfArch = L.archW * 0.5;
    const archRise = L.archCrownY - L.springY;
    const spandrelD = L.wallD - 0.028;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spPts = archStyle === 'pointed_gothic'
            ? [
                [sgn * halfArch, 0],
                [sgn * halfArch, archRise],
                [0, archRise],
                [sgn * halfArch * 0.34, archRise * 0.82],
                [sgn * halfArch * 0.72, archRise * 0.46],
                [sgn * halfArch * 0.96, archRise * 0.06]
            ]
            : [
                [sgn * halfArch, 0],
                [sgn * halfArch, archRise],
                [0, archRise],
                [sgn * halfArch * 0.36, archRise],
                [sgn * halfArch * 0.36, archRise * 0.66],
                [sgn * halfArch * 0.70, archRise * 0.66],
                [sgn * halfArch * 0.70, archRise * 0.30],
                [sgn * halfArch * 0.96, archRise * 0.30]
            ];
        const spGeo = makeBeveledExtrude(spPts, spandrelD, 0.008, { axis: 'z', cornerRadius: 0.006 });
        const spMesh = markNamedPart(makeMesh(`arch_spandrel_${tag}`, spGeo, matTrim));
        spMesh.position.set(0, L.springY, 0);
        animGroup.add(spMesh);
        spGeo.dispose();

        const voussoirSpecs = archStyle === 'pointed_gothic'
            ? [
                { x: sgn * 0.52, y: L.springY + 0.14, rotZ: sgn * 0.24, w: 0.15, h: 0.20 },
                { x: sgn * 0.40, y: L.springY + 0.34, rotZ: sgn * 0.62, w: 0.15, h: 0.21 },
                { x: sgn * 0.22, y: L.springY + 0.50, rotZ: sgn * 1.04, w: 0.15, h: 0.20 }
            ]
            : [
                { x: sgn * 0.50, y: L.springY + 0.14, rotZ: 0, w: 0.18, h: 0.20 },
                { x: sgn * 0.36, y: L.springY + 0.34, rotZ: 0, w: 0.22, h: 0.18 },
                { x: sgn * 0.18, y: L.springY + 0.52, rotZ: 0, w: 0.22, h: 0.16 }
            ];
        for (let i = 0; i < voussoirSpecs.length; i++) {
            const v = voussoirSpecs[i];
            const vGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(v.w, v.h, L.wallD + 0.056, 0.012, 1, 2.4)));
            const vMesh = makeMesh(`arch_voussoir_${tag}_${i + 1}`, vGeo, i === 1 ? matObsidian : matTrim);
            vMesh.position.set(v.x, v.y, 0);
            vMesh.rotation.z = v.rotZ;
            animGroup.add(vMesh);
            vGeo.dispose();
        }
    }

    // 3. Faceted Obsidian Keystone + Glowing Core Crystal (visible both Front & Back)
    const keyPts = archStyle === 'pointed_gothic'
        ? [[-0.14, 0.18], [0, 0.25], [0.14, 0.18], [0.09, -0.15], [0, -0.20], [-0.09, -0.15]]
        : [[-0.16, 0.16], [0.16, 0.16], [0.12, -0.14], [-0.12, -0.14]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(keyPts, L.wallD + 0.096, 0.012, { axis: 'z', cornerRadius: 0.008 })));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matObsidian));
    keystone.position.set(0, L.archCrownY + 0.04, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
    coreGeo.scale(0.75, 1.35, 3.6);
    const keystoneCore = markNamedPart(makeMesh('keystone_rune_core', coreGeo, matRune, false));
    keystoneCore.position.set(0, L.archCrownY + 0.04, 0);
    animGroup.add(keystoneCore);
    coreGeo.dispose();

    // 4. Top Cornice, Recessed Frieze & Anti-Tiling Ashlar Relief (Front + Back)
    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matObsidian));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const frieze = markNamedPart(makeMesh('cornice_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.072, L.wallD + 0.044, 0.010, 1, 2.6)), matMetal));
    frieze.position.set(0, L.wallH - L.corniceH - 0.036, 0);
    animGroup.add(frieze);

    const ashlarSpecs = [
        [-0.80, 0.70, 0.184, 0.22, 0.13],
        [0.81, 2.02, 0.184, 0.20, 0.14],
        [-0.79, 2.10, -0.184, 0.22, 0.13],
        [0.80, 0.72, -0.184, 0.21, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.5);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 5. Optional Structure: Obsidian Rune Braziers (Front) & Iron Ring Clasps (Back)
    if (hasRuneBraziers) {
        const bowlProfile = [
            [0, 0], [0.045, 0], [0.062, 0.035], [0.098, 0.085],
            [0.106, 0.125], [0.082, 0.125], [0.068, 0.082], [0, 0.076]
        ];
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 8));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        emberGeo.scale(0.95, 1.38, 0.95);
        const ringGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.80;
            const by = 1.62;
            const bz = L.wallD * 0.5 + 0.09;

            const bracket = markNamedPart(makeMesh(`sconce_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.18, 0.16, 0.010, 1, 2.6)), matMetal));
            bracket.position.set(bx, by - 0.05, L.wallD * 0.5 + 0.055);
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`sconce_bowl_${tag}`, bowlGeo, matObsidian));
            bowl.position.set(bx, by + 0.02, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`sconce_ember_${tag}`, emberGeo, matRune, false);
            ember.position.set(bx, by + 0.16, bz);
            ember.rotation.y = sgn * 0.4;
            animGroup.add(ember);

            const rearMount = makeMesh(`rear_clasp_${tag}`, makeRoundedBox(0.088, 0.11, 0.036, 0.010, 1, 2.6), matMetal);
            rearMount.position.set(bx, by, -L.wallD * 0.5 - 0.016);
            animGroup.add(rearMount);

            const rearRing = makeMesh(`rear_ring_${tag}`, ringGeo, matMetal);
            rearRing.position.set(bx, by - 0.045, -L.wallD * 0.5 - 0.042);
            animGroup.add(rearRing);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        ringGeo.dispose();
    }

    // 6. Optional Structure: Jagged Obsidian Crown Shards (strictly inside |x| <= 0.86)
    if (hasCrownSpikes) {
        const spikeSpecs = [
            { x: 0, h: 0.34, w: 0.16, d: 0.15, tilt: 0 },
            { x: -0.44, h: 0.24, w: 0.13, d: 0.13, tilt: 0.06 },
            { x: 0.44, h: 0.24, w: 0.13, d: 0.13, tilt: -0.06 },
            { x: -0.80, h: 0.29, w: 0.15, d: 0.14, tilt: 0.08 },
            { x: 0.80, h: 0.29, w: 0.15, d: 0.14, tilt: -0.08 }
        ];
        for (let i = 0; i < spikeSpecs.length; i++) {
            const sp = spikeSpecs[i];
            const pts = [[-sp.w * 0.5, 0], [sp.w * 0.5, 0], [sp.w * 0.26, sp.h * 0.62], [0, sp.h], [-sp.w * 0.26, sp.h * 0.62]];
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(pts, sp.d, 0.010, { axis: 'z', cornerRadius: 0.004 })));
            const spike = markNamedPart(makeMesh(`crown_obsidian_shard_${i + 1}`, spGeo, matObsidian));
            spike.position.set(sp.x, L.wallH - 0.016, 0);
            spike.rotation.z = sp.tilt;
            animGroup.add(spike);
            spGeo.dispose();
        }
    }

    // 7. Modular 2m Snap Sockets & Walkthrough Archway Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [L.wallW * 0.5 - L.pierW * 0.5, pierH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, pierH * 0.5, L.wallD * 0.55]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.wallW * 0.5 - L.pierW * 0.5), pierH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, pierH * 0.5, L.wallD * 0.55]
    });
    const lintelH = L.wallH - L.archCrownY;
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.archCrownY + lintelH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, lintelH * 0.5, L.wallD * 0.62]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}