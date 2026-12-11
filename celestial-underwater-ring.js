// Asset: celestial_underwater_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi enchanted celestial underwater signet ring with faceted star-pearl core, crystal sea-dome, coral prongs, dual orbital astrolabe rings, and optional abyssal coral plinth.
// Rig: handheld_showcase (core_pivot + ring_1_pivot + ring_2_pivot) | Socket: pickup_center (provides: pickup)

export const meta = {
    id: 'celestial_underwater_ring',
    name: 'Celestial Underwater Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equipable_relic'],
    sceneTags: ['ring', 'celestial', 'underwater', 'abyssal', 'pearl', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasOrbitalHalo: { type: 'boolean', group: 'structure', default: true },
        hasCoralPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Starlight Ring',
            values: { rarity: 'epic', accentColor: '', bandThickness: 1.0, hasOrbitalHalo: true, hasCoralPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tidepool Band',
            values: { rarity: 'rare', accentColor: '', bandThickness: 0.85, hasOrbitalHalo: false, hasCoralPlinth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign Leviathan Signet',
            values: { rarity: 'legendary', accentColor: '', bandThickness: 1.2, hasOrbitalHalo: true, hasCoralPlinth: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Eclipse',
            values: { rarity: 'epic', accentColor: '#00E5FF', bandThickness: 1.05, hasOrbitalHalo: true, hasCoralPlinth: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Astral Relic Bare',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', bandThickness: 1.1, hasOrbitalHalo: true, hasCoralPlinth: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_pearl_chalice', 'starlight_compass_amulet', 'sunken_coral_crown', 'tidal_astrolabe_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandThickness = clamp(options.bandThickness, 0.8, 1.25, 1.0);
    const hasOrbitalHalo = options.hasOrbitalHalo !== undefined ? Boolean(options.hasOrbitalHalo) : true;
    const hasCoralPlinth = options.hasCoralPlinth !== undefined ? Boolean(options.hasCoralPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandThickness, hasOrbitalHalo, hasCoralPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { band: '#2F6594', gold: '#B8C8D8', coral: '#D97B84', stone: '#4B5E70', core: '#38E0FF' },
        epic: { band: '#26446E', gold: '#D4A24C', coral: '#DF6E7D', stone: '#435466', core: '#00E5FF' },
        legendary: { band: '#283163', gold: '#E8BA54', coral: '#E8687A', stone: '#3D485C', core: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = hasCoralPlinth ? 0.082 * S : 0;
    const rRing = 0.112 * S;
    const rTube = 0.024 * S * bandThickness;
    const ringCenterY = plinthH + rRing + rTube * 0.72;
    const crownY = ringCenterY + rRing + rTube * 0.62;
    const rCore = 0.034 * S;
    const rDome = 0.050 * S;

    const L = strictLayout({
        S,
        bt: bandThickness,
        plinthH,
        rPlinth: 0.152 * S,
        rRing,
        rTube,
        ringCenterY,
        crownY,
        rCore,
        rDome,
        rOrbit1: 0.228 * S,
        rOrbit2: 0.258 * S,
        orbitCenterY: ringCenterY + 0.026 * S
    });

    const matBand = makeMat('mat_ring_band', 'primary_surface', {
        color: pal.band, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_celestial_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matOrbit = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matStone = makeMat('mat_coral_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matCoral = makeMat('mat_coral_branch', 'organic_skin', {
        color: pal.coral, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matPearl = makeMat('mat_nacre_pearl', 'secondary_trim', {
        color: '#F4EFE4', roughness: 0.20, metalness: 0.14, hdrClearcoat: 0.85
    });
    const matGlass = makeMat('mat_abyssal_glass', 'glass_clear', {
        color: '#A6ECFF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_celestial_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.16,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_celestial_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#1B3252';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8C266';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#5CE6FF';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? r * 0.62 : r * 0.24;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#FFF3D1';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.12, r * 0.46, Math.PI * 0.15, Math.PI * 0.85);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_ring_band) matByName.mat_ring_band.color.set(p.band);
        if (matByName.mat_celestial_gold) matByName.mat_celestial_gold.color.set(p.gold);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.gold);
        if (matByName.mat_coral_branch) matByName.mat_coral_branch.color.set(p.coral);
        if (matByName.mat_coral_plinth) matByName.mat_coral_plinth.color.set(p.stone);
        if (matByName.mat_celestial_core) {
            matByName.mat_celestial_core.color.set(g);
            setDayEmissive(matByName.mat_celestial_core, g, 0.38);
            setNightEmissive(matByName.mat_celestial_core, g, 1.45);
        }
    });

    // 1. Primary Sculpted Ring Band (upright in XY plane, thicker toward crown shoulders)
    const bandSegs = lodSeg(32, 20);
    const bandPts = [];
    const bandRadii = [];
    const innerPts = [];
    for (let i = 0; i < bandSegs; i++) {
        const theta = (i / bandSegs) * Math.PI * 2;
        const cx = Math.sin(theta) * L.rRing;
        const cy = L.ringCenterY - Math.cos(theta) * L.rRing;
        bandPts.push([cx, cy, 0]);
        const crownWeight = 0.5 - 0.5 * Math.cos(theta);
        bandRadii.push(L.rTube * (0.86 + 0.34 * crownWeight));
        innerPts.push([
            Math.sin(theta) * (L.rRing - L.rTube * 0.62),
            L.ringCenterY - Math.cos(theta) * (L.rRing - L.rTube * 0.62),
            0
        ]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, bandRadii, bandSegs, lodSeg(12, 8), {
        closed: true, profile: 'd_trim', aspect: 1.38, normalHint: [0, 0, 1]
    }));
    animGroup.add(markNamedPart(makeMesh('ring_main_band', bandGeo, matBand)));
    bandGeo.dispose();

    const innerGeo = bakeConvexEdgeHighlight(makeTaperedTube(innerPts, L.rTube * 0.42, bandSegs, lodSeg(10, 6), {
        closed: true, profile: 'round', normalHint: [0, 0, 1]
    }));
    animGroup.add(markNamedPart(makeMesh('ring_inner_liner', innerGeo, matGold)));
    innerGeo.dispose();

    // Basal signet foot (stabilizes bare ring on floor & anchors cleanly into plinth cushion)
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S * L.bt, 0.026 * S, 0.068 * S * L.bt, 0.009 * S, 2, 2.3));
    const footMesh = markNamedPart(makeMesh('ring_basal_foot', footGeo, matGold));
    footMesh.position.set(0, L.ringCenterY - L.rRing - L.rTube * 0.52, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    // 2. Sculpted Wave-Crest Shoulder Filigree (+X and -X, plus front/back relief medallions)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wavePts = [];
        const waveR = [];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const ang = (0.28 + t * 0.60) * Math.PI;
            const rArc = L.rRing + L.rTube * (0.95 + 0.16 * Math.sin(t * Math.PI));
            const zWave = Math.sin(t * Math.PI * 2) * 0.014 * S * sgn;
            wavePts.push([sgn * Math.sin(ang) * rArc, L.ringCenterY - Math.cos(ang) * rArc, zWave]);
            waveR.push(0.0085 * S * (0.55 + 0.65 * Math.sin(t * Math.PI)));
        }
        const waveGeo = bakeConvexEdgeHighlight(makeTaperedTube(wavePts, waveR, 14, 7, { profile: 'strap', aspect: 1.5 }));
        animGroup.add(markNamedPart(makeMesh(`ring_wave_shoulder_${tag}`, waveGeo, matGold)));
        waveGeo.dispose();

        // Embedded side-flank celestial pearls on both front (+Z) and back (-Z) faces
        for (const zSgn of [1, -1]) {
            const pGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
            const pMesh = makeMesh(`ring_shoulder_pearl_${tag}_${zSgn > 0 ? 'f' : 'b'}`, pGeo, matPearl);
            const aPearl = 0.62 * Math.PI;
            pMesh.position.set(
                sgn * Math.sin(aPearl) * (L.rRing + L.rTube * 0.15),
                L.ringCenterY - Math.cos(aPearl) * (L.rRing + L.rTube * 0.15),
                zSgn * (L.rTube * 1.18)
            );
            animGroup.add(pMesh);
            pGeo.dispose();
        }
        void idx;
    }

    // Front (+Z) and Back (-Z) lower band star-bosses for 4-view polish
    const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (const [zTag, zSgn] of [['front', 1], ['back', -1]]) {
        const boss = makeMesh(`ring_flank_crest_${zTag}`, bossGeo, matGold);
        boss.position.set(0, L.ringCenterY - L.rRing + 0.012 * S, zSgn * (L.rTube * 1.24));
        boss.scale.set(1.15, 0.85, 0.55);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // Asymmetric tiny coral sprig accent on upper-right shoulder
    const sprigPts = [
        [L.rRing * 0.68, L.ringCenterY + L.rRing * 0.62, 0.010 * S],
        [L.rRing * 0.84, L.ringCenterY + L.rRing * 0.78, 0.018 * S],
        [L.rRing * 0.96, L.ringCenterY + L.rRing * 0.96, 0.012 * S]
    ];
    const sprigGeo = makeTaperedTube(sprigPts, [0.011 * S, 0.008 * S, 0.004 * S], 8, 6);
    animGroup.add(markNamedPart(makeMesh('ring_asymmetric_coral_sprig', sprigGeo, matCoral)));
    sprigGeo.dispose();

    // 3. Hero Crown Gallery, Prongs, Crystal Sea-Dome & Spinning Celestial Core
    const bezelY0 = L.crownY - 0.044 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bezelY0],
        [0.036 * S, bezelY0],
        [0.056 * S, bezelY0 + 0.018 * S],
        [0.062 * S, bezelY0 + 0.032 * S],
        [0.050 * S, bezelY0 + 0.038 * S],
        [0.038 * S, bezelY0 + 0.026 * S],
        [0, bezelY0 + 0.024 * S]
    ], lodSeg(16, 12)));
    animGroup.add(markNamedPart(makeMesh('crown_bezel_cup', bezelGeo, matGold)));
    bezelGeo.dispose();

    // 6 Sculpted Coral-Claw Prongs strictly outside rDome + 0.005 * S (zero dome clip)
    const prongCount = 6;
    const tipPearlGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < prongCount; i++) {
        const a = (i / prongCount) * Math.PI * 2 + Math.PI / 6;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const rBase = 0.054 * S;
        const rMid = L.rDome + 0.009 * S;
        const rTip = L.rDome * 0.76 + 0.006 * S;
        const pPts = [
            [c * rBase, bezelY0 + 0.014 * S, s * rBase],
            [c * rMid, L.crownY - 0.004 * S, s * rMid],
            [c * (rMid - 0.003 * S), L.crownY + L.rDome * 0.56, s * (rMid - 0.003 * S)],
            [c * rTip, L.crownY + L.rDome * 0.84, s * rTip]
        ];
        const pGeo = bakeConvexEdgeHighlight(makeTaperedTube(pPts, [0.008 * S, 0.007 * S, 0.0055 * S, 0.004 * S], 10, 6));
        animGroup.add(makeMesh(`crown_prong_${i + 1}`, pGeo, matGold));
        pGeo.dispose();

        const tipP = makeMesh(`crown_prong_pearl_${i + 1}`, tipPearlGeo, matPearl);
        tipP.position.set(c * rTip, L.crownY + L.rDome * 0.86, s * rTip);
        animGroup.add(tipP);
    }
    tipPearlGeo.dispose();

    // Twin Celestial Crescent Horns flanking the crown bezel
    for (const sgn of [-1, 1]) {
        const cPts = [];
        const cR = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const ang = -0.35 + t * 1.45;
            cPts.push([
                sgn * (0.048 * S + Math.cos(ang) * 0.028 * S),
                L.crownY - 0.016 * S + Math.sin(ang) * 0.048 * S,
                0
            ]);
            cR.push(0.007 * S * (0.45 + 0.75 * Math.sin(t * Math.PI)));
        }
        const cGeo = bakeConvexEdgeHighlight(makeTaperedTube(cPts, cR, 10, 6));
        animGroup.add(makeMesh(`crown_crescent_horn_${sgn > 0 ? 'l' : 'r'}`, cGeo, matGold));
        cGeo.dispose();
    }

    // Outer Crystal Sea-Dome (FrontSide, depthWrite: false)
    const domePts = [];
    const domeSteps = 12;
    for (let i = 0; i <= domeSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / domeSteps) * Math.PI;
        const rx = i === 0 || i === domeSteps ? 0 : Math.cos(phi) * L.rDome;
        const ry = Math.sin(phi) * L.rDome;
        domePts.push([rx, ry]);
    }
    const domeGeo = makeLatheProfile(domePts, lodSeg(18, 12));
    const domeMesh = markNamedPart(makeMesh('crown_crystal_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.crownY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // Core Pivot (Zeroed Rest Pose, energy_core role)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const starCoreMesh = markNamedPart(makeMesh('core_star_gem', starCoreGeo, matCore, false));
    corePivot.add(starCoreMesh);
    starCoreGeo.dispose();

    const eqPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        eqPts.push([Math.cos(a) * L.rCore * 1.12, 0, Math.sin(a) * L.rCore * 1.12]);
    }
    const eqGeo = makeTaperedTube(eqPts, 0.0042 * S, 16, 6, { closed: true });
    corePivot.add(makeMesh('core_equator_band', eqGeo, matGold, false));
    eqGeo.dispose();

    // 4. Optional Dual Orbital Celestial Astrolabe Rings (Strict clearance > maxBodyOuterR + 0.025 * S)
    if (hasOrbitalHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbitCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.28] });

        const o1Pts = [];
        const oSegs = lodSeg(32, 20);
        for (let i = 0; i < oSegs; i++) {
            const a = (i / oSegs) * Math.PI * 2;
            o1Pts.push([Math.cos(a) * L.rOrbit1, 0, Math.sin(a) * L.rOrbit1]);
        }
        const o1Geo = bakeConvexEdgeHighlight(makeTaperedTube(o1Pts, 0.0065 * S, oSegs, 6, {
            closed: true, profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0]
        }));
        const o1Mesh = markNamedPart(makeMesh('orbit_astrolabe_inner', o1Geo, matOrbit, false));
        o1Mesh.userData.allowFloat = true;
        ring1Offset.add(o1Mesh);
        o1Geo.dispose();

        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const node = makeMesh(`orbit_star_node_${i + 1}`, nodeGeo, i % 2 === 0 ? matCore : matPearl, false);
            node.position.set(Math.cos(a) * L.rOrbit1, 0, Math.sin(a) * L.rOrbit1);
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }
        nodeGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbitCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0.65, -0.32] });

        const o2Pts = [];
        for (let i = 0; i < oSegs; i++) {
            const a = (i / oSegs) * Math.PI * 2;
            o2Pts.push([Math.cos(a) * L.rOrbit2, 0, Math.sin(a) * L.rOrbit2]);
        }
        const o2Geo = bakeConvexEdgeHighlight(makeTaperedTube(o2Pts, 0.0045 * S, oSegs, 6, {
            closed: true, profile: 'round', normalHint: [0, 1, 0]
        }));
        const o2Mesh = markNamedPart(makeMesh('orbit_astrolabe_outer', o2Geo, matOrbit, false));
        o2Mesh.userData.allowFloat = true;
        ring2Offset.add(o2Mesh);
        o2Geo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.4;
            const sh = makeMesh(`orbit_shard_${i + 1}`, shardGeo, matCore, false);
            sh.position.set(Math.cos(a) * L.rOrbit2, 0, Math.sin(a) * L.rOrbit2);
            sh.scale.set(0.8, 1.4, 0.8);
            sh.userData.allowFloat = true;
            ring2Offset.add(sh);
        }
        shardGeo.dispose();
    }

    // 5. Optional Abyssal Coral & Nacre Display Plinth
    if (hasCoralPlinth) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlinth, 0],
            [L.rPlinth * 0.96, L.plinthH * 0.28],
            [L.rPlinth * 0.82, L.plinthH * 0.48],
            [L.rPlinth * 0.86, L.plinthH * 0.86],
            [L.rPlinth * 0.74, L.plinthH],
            [0, L.plinthH]
        ], lodSeg(16, 12)));
        animGroup.add(markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone)));
        plinthGeo.dispose();

        const trimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.83, L.plinthH * 0.36],
            [L.rPlinth * 0.94, L.plinthH * 0.40],
            [L.rPlinth * 0.94, L.plinthH * 0.56],
            [L.rPlinth * 0.83, L.plinthH * 0.60]
        ], lodSeg(16, 12)));
        animGroup.add(makeMesh('plinth_brass_ring', trimGeo, matGold));
        trimGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, L.plinthH - 0.004 * S],
            [L.rPlinth * 0.66, L.plinthH - 0.004 * S],
            [L.rPlinth * 0.62, L.plinthH + 0.016 * S],
            [L.rPlinth * 0.38, L.plinthH + 0.024 * S],
            [0, L.plinthH + 0.022 * S]
        ], lodSeg(14, 10));
        animGroup.add(markNamedPart(makeMesh('plinth_nacre_cushion', cushionGeo, matPearl)));
        cushionGeo.dispose();

        // Dedicated Front Crest Boss + Circular Celestial-Tide Medallion Decal
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.4));
        const plateMesh = markNamedPart(makeMesh('plinth_front_boss', plateGeo, matGold));
        plateMesh.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.89);
        animGroup.add(plateMesh);
        plateGeo.dispose();

        mountSurfaceDecal('plinth_crest_decal', plateMesh, matCrestDecal, [0.044 * S, 0.044 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // 4 Sculpted Coral Branches framing the ring flanks (micro-tilted via rand())
        const coralAngles = [0.22 * Math.PI, 0.78 * Math.PI, -0.22 * Math.PI, -0.78 * Math.PI];
        for (const [ci, ca] of coralAngles.entries()) {
            const jitter = (rand() - 0.5) * 0.14;
            const ang = ca + jitter;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const r0 = L.rPlinth * 0.72;
            const r1 = L.rPlinth * 0.88;
            const r2 = L.rPlinth * 0.96;
            const cPts = [
                [c * r0, L.plinthH * 0.65, s * r0],
                [c * r1, L.plinthH + 0.042 * S, s * r1],
                [c * r2, L.plinthH + 0.088 * S + (ci % 2) * 0.018 * S, s * r2]
            ];
            const coralGeo = makeTaperedTube(cPts, [0.014 * S, 0.010 * S, 0.005 * S], 10, 6);
            animGroup.add(makeMesh(`plinth_coral_branch_${ci + 1}`, coralGeo, matCoral));
            coralGeo.dispose();
        }

        // 6 Rim Pearls circling the plinth waist
        const rimPearlGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const rp = makeMesh(`plinth_rim_pearl_${i + 1}`, rimPearlGeo, matPearl);
            rp.position.set(Math.cos(a) * L.rPlinth * 0.93, L.plinthH * 0.48, Math.sin(a) * L.rPlinth * 0.93);
            animGroup.add(rp);
        }
        rimPearlGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ring_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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