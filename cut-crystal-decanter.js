// Asset: cut_crystal_decanter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Luxury diamond-cut crystal decanter with opaque glowing spirit core, gilded brass collar & tag, faceted stopper, optional walnut-velvet display plinth, and matching rocks tumblers.

export const meta = {
    id: 'cut_crystal_decanter',
    name: 'Cut Crystal Decanter',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'luxury_glassware', 'removable_stopper'],
    sceneTags: ['decanter', 'crystal', 'glassware', 'luxury', 'ecommerce', 'whisky', 'royal', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_bourbon', options: ['amber_bourbon', 'ruby_port', 'emerald_absinthe'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasGlasses: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Bourbon Reserve', values: { colorway: 'amber_bourbon', accentColor: '', bodyWidth: 1.0, hasPedestal: true, hasGlasses: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solo Emerald Carafe', values: { colorway: 'emerald_absinthe', accentColor: '', bodyWidth: 0.85, hasPedestal: false, hasGlasses: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ruby Port Set', values: { colorway: 'ruby_port', accentColor: '', bodyWidth: 1.15, hasPedestal: true, hasGlasses: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Backlit Lounge Edition', values: { colorway: 'amber_bourbon', accentColor: '#FF9E2C', bodyWidth: 1.03, hasPedestal: true, hasGlasses: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slender Royal Pedestal', values: { colorway: 'ruby_port', accentColor: '#D4A24C', bodyWidth: 0.91, hasPedestal: true, hasGlasses: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cut_crystal_rocks_glass', 'brass_bar_tray', 'vintage_pocket_watch', 'luxury_perfume_flacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_bourbon', 'ruby_port', 'emerald_absinthe'], 'amber_bourbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.85, 1.18, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasGlasses = options.hasGlasses !== undefined ? Boolean(options.hasGlasses) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasPedestal, hasGlasses, nightMode, scale: S });

    const PALETTES = {
        amber_bourbon: {
            crystal: '#E6F4FC', liquid: '#B85A14', liquidGlow: '#FF9E2C',
            brass: '#D4A24C', wood: '#5A3821', velvet: '#3A1D24', glow: '#FF9E2C', label: 'RESERVE 1924'
        },
        ruby_port: {
            crystal: '#EEF2FA', liquid: '#7E162B', liquidGlow: '#FF3B6B',
            brass: '#DFB668', wood: '#3E251B', velvet: '#1F2436', glow: '#FF3B6B', label: 'VINTAGE PORT'
        },
        emerald_absinthe: {
            crystal: '#E4FAF2', liquid: '#217A48', liquidGlow: '#2EE59D',
            brass: '#C9B278', wood: '#352B22', velvet: '#1E2D28', glow: '#2EE59D', label: 'VERTE ELIXIR'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_bourbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBody = 0.215 * bodyWidth * S;
    const rBase = 0.165 * bodyWidth * S;
    const rNeck = 0.068 * S;
    const rLip = 0.092 * S;
    const rGlass = 0.088 * S;
    const glassX = rBody + rGlass + 0.125 * S;
    const plinthH = 0.135 * S;
    const footH = 0.022 * S;
    const padH = 0.014 * S;
    const plinthW = hasGlasses ? (glassX + rGlass + 0.12 * S) * 2 : Math.max(0.64 * S, rBody * 2 + 0.24 * S);
    const plinthD = Math.max(0.56 * S, rBody * 2 + 0.22 * S);
    const deckY = hasPedestal ? (footH + plinthH + padH - 0.008 * S) : 0;

    const L = strictLayout({
        S, bodyWidth, rBody, rBase, rNeck, rLip, rGlass, glassX,
        plinthW, plinthH, plinthD, footH, padH, deckY,
        bodyH: 0.48 * S, neckH: 0.22 * S, stopperBaseY: deckY + 0.77 * S,
        glassH: 0.235 * S, glassZ: 0.055 * S,
        hasPedestal: hasPedestal ? 1 : 0,
        hasGlasses: hasGlasses ? 1 : 0
    });

    const matCrystal = makeMat('mat_decanter_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.09, metalness: 0.12, hdrMetalness: 0.18, hdrClearcoat: 0.95,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
    });
    const matLiquid = makeMat('mat_decanter_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.14, metalness: 0.06, hdrClearcoat: 0.80,
        emissive: pal.liquidGlow, emissiveIntensity: nightMode ? 0.82 : 0.14,
        dayEmissive: pal.liquidGlow, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.liquidGlow, nightEmissiveIntensity: 0.82, nightUseAccent: true
    });
    const matBrass = makeMat('mat_decanter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWalnut = makeMat('mat_decanter_walnut', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_decanter_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIce = makeMat('mat_decanter_ice', 'secondary_trim', {
        color: '#EBF6FF', roughness: 0.12, metalness: 0.06, hdrClearcoat: 0.72
    });
    const matGlow = makeMat('mat_decanter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_bourbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_decanter_crystal) matByName.mat_decanter_crystal.color.set(p.crystal);
        if (matByName.mat_decanter_liquid) {
            matByName.mat_decanter_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_decanter_liquid, p.liquidGlow, 0.14);
            setNightEmissive(matByName.mat_decanter_liquid, g, 0.82);
        }
        if (matByName.mat_decanter_brass) matByName.mat_decanter_brass.color.set(p.brass);
        if (matByName.mat_decanter_walnut) matByName.mat_decanter_walnut.color.set(p.wood);
        if (matByName.mat_decanter_velvet) matByName.mat_decanter_velvet.color.set(p.velvet);
        if (matByName.mat_decanter_glow) {
            matByName.mat_decanter_glow.color.set(g);
            setDayEmissive(matByName.mat_decanter_glow, g, 0.25);
            setNightEmissive(matByName.mat_decanter_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('decanter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matWalnut));
        plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinth);

        const velvetPad = markNamedPart(makeMesh('decanter_velvet_pad', makeRoundedBox(L.plinthW - 0.09 * S, L.padH, L.plinthD - 0.09 * S, 0.008 * S, 2, 2.4), matVelvet));
        velvetPad.position.set(0, L.deckY - L.padH * 0.5 + 0.002 * S, 0);
        animGroup.add(velvetPad);

        const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
        const cornerCapGeo = makeRoundedBox(0.042 * S, L.plinthH * 0.72, 0.042 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.42), L.footH * 0.5, sz * (L.plinthD * 0.40));
                animGroup.add(foot);

                const cap = makeMesh(`plinth_corner_${tag}`, cornerCapGeo, matBrass);
                cap.position.set(sx * (L.plinthW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.5 - 0.008 * S, sz * (L.plinthD * 0.5 - 0.012 * S));
                animGroup.add(cap);
            }
        }
        footGeo.dispose();
        cornerCapGeo.dispose();

        const underGlowGeo = new THREE.TorusGeometry(L.rBase * 0.92, 0.011 * S, 8, 24);
        const underGlow = makeMesh('decanter_under_glow_ring', underGlowGeo, matGlow, false);
        underGlow.rotation.x = Math.PI * 0.5;
        underGlow.position.set(0, L.deckY + 0.006 * S, 0);
        animGroup.add(underGlow);
        underGlowGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('decanter_plaque_bezel', makeRoundedBox(0.32 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.55), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_decanter_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#171210';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.label, w * 0.5, h * 0.42, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText('HAND-CUT LEAD CRYSTAL', w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('decanter_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.058 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    // Decanter Heavy Faceted Base Foot & Brass Ring
    const baseFootGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBase * 0.94, 0],
        [L.rBase, 0.018 * S],
        [L.rBase * 0.96, 0.068 * S],
        [L.rBase * 0.88, 0.095 * S],
        [0, 0.095 * S]
    ], 8)), 0.14);
    const baseFoot = markNamedPart(makeMesh('decanter_base_foot', baseFootGeo, matCrystal));
    baseFoot.position.set(0, L.deckY, 0);
    animGroup.add(baseFoot);

    const baseRingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.90, 0],
        [L.rBase * 1.03, 0.010 * S],
        [L.rBase * 1.03, 0.026 * S],
        [L.rBase * 0.90, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    const baseRing = makeMesh('decanter_base_brass_ring', baseRingGeo, matBrass);
    baseRing.position.set(0, L.deckY + 0.004 * S, 0);
    animGroup.add(baseRing);

    // Inner Opaque Glossy Spirit Core + Meniscus
    const liqGeo = makeLatheProfile([
        [0, 0.105 * S],
        [L.rBase * 0.80, 0.105 * S],
        [L.rBody * 0.85, 0.21 * S],
        [L.rBody * 0.86, 0.37 * S],
        [L.rBody * 0.78, 0.425 * S],
        [0, 0.425 * S]
    ], 16);
    const liquidCore = markNamedPart(makeMesh('decanter_liquid_core', liqGeo, matLiquid));
    liquidCore.position.set(0, L.deckY, 0);
    animGroup.add(liquidCore);

    const meniscusGeo = makeLatheProfile([
        [0, 0.422 * S],
        [L.rBody * 0.77, 0.424 * S],
        [L.rBody * 0.79, 0.436 * S],
        [0, 0.431 * S]
    ], 16);
    const meniscus = makeMesh('decanter_liquid_meniscus', meniscusGeo, matGlow, false);
    meniscus.position.set(0, L.deckY, 0);
    animGroup.add(meniscus);

    // Outer Diamond-Cut Octagonal Crystal Body
    const bodyGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.085 * S],
        [L.rBase * 0.92, 0.085 * S],
        [L.rBody * 0.98, 0.195 * S],
        [L.rBody, 0.415 * S],
        [L.rBody * 0.86, 0.505 * S],
        [L.rNeck * 1.42, 0.565 * S],
        [0, 0.565 * S]
    ], 8)), 0.18);
    const bodyCrystal = markNamedPart(makeMesh('decanter_body_crystal', bodyGeo, matCrystal));
    bodyCrystal.position.set(0, L.deckY, 0);
    animGroup.add(bodyCrystal);

    // 8 Cut-Crystal Vertical Ribs + 8 Diamond Hobstar Relief Facets (4-View Detail)
    const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.032 * S, 0.26 * S, 0.024 * S, 0.006 * S, 1, 2.2)), 0.16);
    const hobstarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), 0.20);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const ribR = L.rBody * 0.945;
        const rib = makeMesh(`decanter_facet_rib_${i}`, ribGeo, matCrystal);
        rib.position.set(Math.sin(ang) * ribR, L.deckY + 0.305 * S, Math.cos(ang) * ribR);
        rib.rotation.y = ang;
        animGroup.add(rib);

        const faceAng = ang + Math.PI / 8;
        const faceR = L.rBody * Math.cos(Math.PI / 8) * 0.985;
        const hobstar = makeMesh(`decanter_hobstar_${i}`, hobstarGeo, matCrystal);
        hobstar.position.set(Math.sin(faceAng) * faceR, L.deckY + 0.305 * S, Math.cos(faceAng) * faceR);
        hobstar.rotation.y = faceAng;
        hobstar.scale.set(0.88, 1.15, 0.28);
        animGroup.add(hobstar);
    }
    ribGeo.dispose();
    hobstarGeo.dispose();

    // Fluted Crystal Neck & Flared Pour Lip
    const neckGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.550 * S],
        [L.rNeck * 1.44, 0.550 * S],
        [L.rNeck * 1.06, 0.610 * S],
        [L.rNeck, 0.725 * S],
        [L.rLip, 0.768 * S],
        [L.rLip * 0.86, 0.785 * S],
        [0, 0.785 * S]
    ], 8)), 0.16);
    const neckCrystal = markNamedPart(makeMesh('decanter_neck_crystal', neckGeo, matCrystal));
    neckCrystal.position.set(0, L.deckY, 0);
    animGroup.add(neckCrystal);

    // Gilded Brass Neck Collar + 8 Decorative Beads
    const neckCollarGeo = makeLatheProfile([
        [0, 0.585 * S],
        [L.rNeck * 1.16, 0.585 * S],
        [L.rNeck * 1.24, 0.600 * S],
        [L.rNeck * 1.24, 0.635 * S],
        [L.rNeck * 1.14, 0.648 * S],
        [0, 0.648 * S]
    ], 16);
    const neckCollar = markNamedPart(makeMesh('decanter_neck_collar_brass', neckCollarGeo, matBrass));
    neckCollar.position.set(0, L.deckY, 0);
    animGroup.add(neckCollar);

    const beadGeo = new THREE.SphereGeometry(0.010 * S, 6, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rBead = L.rNeck * 1.23;
        const bead = makeMesh(`decanter_collar_bead_${i}`, beadGeo, matBrass);
        bead.position.set(Math.sin(ang) * rBead, L.deckY + 0.618 * S, Math.cos(ang) * rBead);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const lipRingGeo = new THREE.TorusGeometry(L.rLip * 0.94, 0.008 * S, 8, 20);
    const lipRing = makeMesh('decanter_pour_lip_brass', lipRingGeo, matBrass);
    lipRing.rotation.x = Math.PI * 0.5;
    lipRing.position.set(0, L.deckY + 0.768 * S, 0);
    animGroup.add(lipRing);
    lipRingGeo.dispose();

    // Suspended Engraved Brass Decanter Medallion & Neck Chain
    const tagZ = L.rBody * Math.cos(Math.PI / 8) + 0.022 * S;
    const tagY = L.deckY + 0.425 * S;
    const chainPts = [
        [-L.rNeck * 1.12, L.deckY + 0.612 * S, L.rNeck * 0.45],
        [-0.085 * S, L.deckY + 0.545 * S, tagZ * 0.78],
        [-0.042 * S, tagY + 0.042 * S, tagZ],
        [0.042 * S, tagY + 0.042 * S, tagZ],
        [0.085 * S, L.deckY + 0.545 * S, tagZ * 0.78],
        [L.rNeck * 1.12, L.deckY + 0.612 * S, L.rNeck * 0.45]
    ];
    const tagChain = makeMesh('decanter_tag_chain', makeTaperedTube(chainPts, 0.0055 * S, 20, 6), matBrass);
    animGroup.add(tagChain);

    const tagMedallionGeo = makeLatheProfile([
        [0, -0.011 * S],
        [0.068 * S, -0.011 * S],
        [0.074 * S, -0.005 * S],
        [0.074 * S, 0.005 * S],
        [0.068 * S, 0.011 * S],
        [0, 0.011 * S]
    ], 16);
    tagMedallionGeo.rotateX(Math.PI * 0.5);
    const tagMedallion = markNamedPart(makeMesh('decanter_tag_medallion', tagMedallionGeo, matBrass));
    tagMedallion.position.set(0, tagY, tagZ);
    animGroup.add(tagMedallion);

    const matMedallionDecal = makeCanvasDecal('mat_decanter_tag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1510';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XO', w * 0.5, h * 0.42, w * 0.68);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillText('1924', w * 0.5, h * 0.66, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('decanter_tag_face', tagMedallion, matMedallionDecal, [0.118 * S, 0.118 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Faceted Diamond Crystal Stopper on core_pivot (Zeroed Rest Pose + Subtle Idle Motion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stopperBaseY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
    }));

    const shankGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rNeck * 0.62, -0.055 * S],
        [L.rNeck * 0.74, 0.012 * S],
        [0, 0.012 * S]
    ], 12);
    corePivot.add(makeMesh('stopper_shank', shankGeo, matIce));

    const stopperCollarGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rNeck * 0.88, 0.008 * S],
        [L.rNeck * 0.94, 0.022 * S],
        [L.rNeck * 0.78, 0.036 * S],
        [0, 0.036 * S]
    ], 16);
    corePivot.add(makeMesh('stopper_collar_brass', stopperCollarGeo, matBrass));

    const stopperCrownGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.032 * S],
        [L.rNeck * 0.66, 0.032 * S],
        [L.rLip * 1.18, 0.095 * S],
        [L.rLip * 1.12, 0.148 * S],
        [L.rNeck * 0.72, 0.195 * S],
        [0, 0.212 * S]
    ], 8)), 0.22);
    corePivot.add(markNamedPart(makeMesh('stopper_crown_crystal', stopperCrownGeo, matCrystal)));

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.24);
    const finial = makeMesh('stopper_finial_gem', finialGeo, matGlow, false);
    finial.position.set(0, 0.118 * S, 0);
    corePivot.add(finial);

    // Optional Matching Pair of Cut Crystal Rocks Tumblers
    if (hasGlasses) {
        const glassOuterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rGlass * 0.84, 0],
            [L.rGlass * 0.90, 0.045 * S],
            [L.rGlass, L.glassH],
            [L.rGlass * 0.88, L.glassH],
            [L.rGlass * 0.82, 0.052 * S],
            [0, 0.052 * S]
        ], 8)), 0.16);
        const glassBaseRingGeo = makeLatheProfile([
            [0, 0],
            [L.rGlass * 0.86, 0],
            [L.rGlass * 0.92, 0.016 * S],
            [L.rGlass * 0.86, 0.022 * S],
            [0, 0.022 * S]
        ], 14);
        const glassLiqGeo = makeLatheProfile([
            [0, 0.056 * S],
            [L.rGlass * 0.76, 0.056 * S],
            [L.rGlass * 0.82, 0.135 * S],
            [0, 0.135 * S]
        ], 14);
        const glassLipGeo = new THREE.TorusGeometry(L.rGlass * 0.96, 0.0055 * S, 6, 16);
        const iceCubeGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.011 * S, 2, 2.3);

        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const gx = sx * L.glassX;
            const gz = L.glassZ;

            const gOuter = markNamedPart(makeMesh(`rocks_glass_${side}`, glassOuterGeo, matCrystal));
            gOuter.position.set(gx, L.deckY, gz);
            animGroup.add(gOuter);

            const gRing = makeMesh(`rocks_glass_ring_${side}`, glassBaseRingGeo, matBrass);
            gRing.position.set(gx, L.deckY + 0.002 * S, gz);
            animGroup.add(gRing);

            const gLiq = makeMesh(`rocks_glass_liquid_${side}`, glassLiqGeo, matLiquid);
            gLiq.position.set(gx, L.deckY, gz);
            animGroup.add(gLiq);

            const gIce = makeMesh(`rocks_glass_ice_${side}`, iceCubeGeo, matIce);
            gIce.position.set(gx + (rand() - 0.5) * 0.012 * S, L.deckY + 0.105 * S, gz + (rand() - 0.5) * 0.012 * S);
            gIce.rotation.set(0.18 + (rand() - 0.5) * 0.16, 0.45 * sx, -0.14 + (rand() - 0.5) * 0.14);
            animGroup.add(gIce);

            const gLip = makeMesh(`rocks_glass_lip_${side}`, glassLipGeo, matBrass);
            gLip.rotation.x = Math.PI * 0.5;
            gLip.position.set(gx, L.deckY + L.glassH - 0.004 * S, gz);
            animGroup.add(gLip);
        }
        glassOuterGeo.dispose();
        glassBaseRingGeo.dispose();
        glassLiqGeo.dispose();
        glassLipGeo.dispose();
        iceCubeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.stopperBaseY + 0.30 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_decanter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}