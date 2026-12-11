// Asset: gold_ferryman_coin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi Charon's Obol medallion with dual-sided engraved decals, milled reeds, obsidian ferry-prow cradle, and orbiting spectral rune ring.

export const meta = {
    id: 'gold_ferryman_coin',
    name: 'Gold Ferryman Coin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_relic'],
    sceneTags: ['coin', 'gold', 'ferryman', 'obol', 'loot', 'pickup', 'relic', 'mythology', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Ferryman Obol',
            values: { rarity: 'legendary', accentColor: '', coinThickness: 1.0, hasCradleStand: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Electrum Obol',
            values: { rarity: 'rare', accentColor: '', coinThickness: 0.75, hasCradleStand: false, hasOrbitRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Underworld Medallion',
            values: { rarity: 'legendary', accentColor: '', coinThickness: 1.35, hasCradleStand: true, hasOrbitRing: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Spectral Styx Glow',
            values: { rarity: 'epic', accentColor: '#00E5FF', coinThickness: 1.05, hasCradleStand: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Ember Toll',
            values: { rarity: 'epic', accentColor: '#FF9E2C', coinThickness: 1.15, hasCradleStand: false, hasOrbitRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['charon_ferry_lantern', 'underworld_toll_pouch', 'obsidian_river_skiff', 'spectral_oar_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.75, 1.35, 1.0);
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coinThickness, hasCradleStand, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: {
            gold: '#C8B88A',
            bronze: '#7D6E52',
            brass: '#B8A26A',
            stone: '#3D4552',
            velvet: '#2C3D5A',
            emissive: '#38BDF8',
            ink: '#4A3B22'
        },
        epic: {
            gold: '#D9A74A',
            bronze: '#855A2B',
            brass: '#CF9A3C',
            stone: '#343646',
            velvet: '#472B59',
            emissive: '#A371F7',
            ink: '#4E3114'
        },
        legendary: {
            gold: '#E8BC4E',
            bronze: '#96692B',
            brass: '#D8A642',
            stone: '#2E333E',
            velvet: '#3E2547',
            emissive: '#00E5FF',
            ink: '#543510'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.emissive);

    const cradleH = hasCradleStand ? 0.068 * S : 0.0;
    const rCoin = 0.165 * S;
    const L = strictLayout({
        S,
        rCoin,
        rField: rCoin * 0.78,
        rRimInner: rCoin * 0.74,
        halfField: 0.017 * S * coinThickness,
        halfRim: 0.028 * S * coinThickness,
        cradleH,
        coinCenterY: hasCradleStand ? cradleH + rCoin - 0.022 * S : rCoin + 0.008 * S,
        rBail: 0.036 * S,
        rOrbit: rCoin + 0.052 * S,
        rMote: 0.013 * S,
        plinthW: rCoin * 1.62,
        plinthD: 0.135 * S
    });

    const matGold = makeMat('mat_coin_gold', 'primary_surface', {
        color: pal.gold,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_coin_bronze', 'secondary_trim', {
        color: pal.bronze,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_coin_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matStone = makeMat('mat_cradle_obsidian', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matEmissive = makeMat('mat_styx_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const drawObverseDecal = (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        const grad = ctx.createRadialGradient(cx, cy - r * 0.18, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#F5D378');
        grad.addColorStop(0.72, pal.gold);
        grad.addColorStop(1, pal.bronze);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.83, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.ink;
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const bx = cx + Math.cos(a) * r * 0.87;
            const by = cy + Math.sin(a) * r * 0.87;
            ctx.beginPath();
            ctx.arc(bx, by, w * 0.012, 0, Math.PI * 2);
            ctx.fill();
        }

        // Stylized Ferryman skiff & waves
        ctx.strokeStyle = pal.ink;
        ctx.fillStyle = pal.ink;
        ctx.lineWidth = w * 0.022;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Hooded ferryman silhouette
        ctx.beginPath();
        ctx.arc(cx - r * 0.02, cy - r * 0.28, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.15, cy + r * 0.14);
        ctx.quadraticCurveTo(cx - r * 0.12, cy - r * 0.16, cx - r * 0.02, cy - r * 0.20);
        ctx.quadraticCurveTo(cx + r * 0.12, cy - r * 0.14, cx + r * 0.14, cy + r * 0.14);
        ctx.closePath();
        ctx.fill();

        // Diagonal ferry pole / oar
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy - r * 0.34);
        ctx.lineTo(cx + r * 0.38, cy + r * 0.36);
        ctx.stroke();

        // Crescent river skiff hull
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.56, cy + r * 0.08);
        ctx.quadraticCurveTo(cx, cy + r * 0.42, cx + r * 0.56, cy + r * 0.08);
        ctx.quadraticCurveTo(cx, cy + r * 0.25, cx - r * 0.56, cy + r * 0.08);
        ctx.fill();

        // River Styx wave arcs
        ctx.lineWidth = w * 0.018;
        for (const wy of [0.42, 0.56]) {
            ctx.beginPath();
            ctx.moveTo(cx - r * 0.42, cy + r * wy);
            ctx.quadraticCurveTo(cx - r * 0.20, cy + r * (wy - 0.09), cx, cy + r * wy);
            ctx.quadraticCurveTo(cx + r * 0.20, cy + r * (wy + 0.09), cx + r * 0.42, cy + r * wy);
            ctx.stroke();
        }

        // Upper inscription arc text
        ctx.fillStyle = pal.ink;
        ctx.font = `bold ${Math.round(w * 0.072)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OBOLVS', cx, cy - r * 0.56, r * 0.95);
    };

    const drawReverseDecal = (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#F0CB6E');
        grad.addColorStop(0.75, pal.gold);
        grad.addColorStop(1, pal.bronze);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.64, 0, Math.PI * 2);
        ctx.stroke();

        // Eight-point underworld compass star
        ctx.fillStyle = pal.ink;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) * 0.25;
            const tipR = i % 2 === 0 ? r * 0.58 : r * 0.36;
            const sideR = r * 0.12;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * tipR, cy + Math.sin(a) * tipR);
            ctx.lineTo(cx + Math.cos(a + 0.35) * sideR, cy + Math.sin(a + 0.35) * sideR);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a - 0.35) * sideR, cy + Math.sin(a - 0.35) * sideR);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#FFF2C2';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.016;
        ctx.stroke();

        ctx.fillStyle = pal.ink;
        ctx.font = `bold ${Math.round(w * 0.068)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STYX', cx, cy + r * 0.74, r * 0.85);
    };

    const matDecalFront = makeCanvasDecal('mat_coin_decal_front', drawObverseDecal, {
        size: 512,
        clipCircle: true,
        transparent: true,
        roughness: 0.32,
        metalness: 0.45
    });
    const matDecalBack = makeCanvasDecal('mat_coin_decal_back', drawReverseDecal, {
        size: 512,
        clipCircle: true,
        transparent: true,
        roughness: 0.34,
        metalness: 0.44
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.gold);
        if (matByName.mat_coin_bronze) matByName.mat_coin_bronze.color.set(p.bronze);
        if (matByName.mat_coin_brass) matByName.mat_coin_brass.color.set(p.brass);
        if (matByName.mat_cradle_obsidian) matByName.mat_cradle_obsidian.color.set(p.stone);
        if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(p.velvet);
        if (matByName.mat_styx_glow) {
            matByName.mat_styx_glow.color.set(g);
            setDayEmissive(matByName.mat_styx_glow, g, 0.34);
            setNightEmissive(matByName.mat_styx_glow, g, 1.45);
        }
    });

    // Rig hierarchy: coin body group + energy core pivot + optional orbit ring pivot
    const coinGroup = makeGroup('ferryman_coin_body');
    coinGroup.position.set(0, L.coinCenterY, 0);
    animGroup.add(coinGroup);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    // Primary Coin Inner Field (flat-capped lathe rotated +90 deg X so faces point +Z / -Z)
    const fieldGeo = makeLatheProfile([
        [0, -L.halfField],
        [L.rField, -L.halfField],
        [L.rField, L.halfField],
        [0, L.halfField]
    ], 28);
    fieldGeo.rotateX(Math.PI * 0.5);
    const fieldMesh = markNamedPart(makeMesh('coin_inner_field', fieldGeo, matGold));
    coinGroup.add(fieldMesh);
    fieldGeo.dispose();

    // Sculpted Raised Outer Beveled Rim Ring (stepped proud of inner field with zero coplanar overlap)
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimInner, -L.halfField * 0.90],
        [L.rField + 0.004 * S, -L.halfRim],
        [L.rCoin - 0.009 * S, -L.halfRim],
        [L.rCoin, -L.halfRim * 0.62],
        [L.rCoin, L.halfRim * 0.62],
        [L.rCoin - 0.009 * S, L.halfRim],
        [L.rField + 0.004 * S, L.halfRim],
        [L.rRimInner, L.halfField * 0.90],
        [L.rRimInner, -L.halfField * 0.90]
    ], 32));
    rimGeo.rotateX(Math.PI * 0.5);
    coinGroup.add(markNamedPart(makeMesh('coin_beveled_rim', rimGeo, matGold)));
    rimGeo.dispose();

    // Twin Stepped Bronze Inner Bezel Grooves (front +Z and back -Z)
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rField - 0.003 * S, sgn * L.halfField * 0.85],
            [L.rField + 0.005 * S, sgn * (L.halfField + 0.005 * S)],
            [L.rField + 0.013 * S, sgn * (L.halfField + 0.005 * S)],
            [L.rField + 0.015 * S, sgn * L.halfField * 0.85],
            [L.rField - 0.003 * S, sgn * L.halfField * 0.85]
        ], 28));
        bezelGeo.rotateX(Math.PI * 0.5);
        coinGroup.add(makeMesh(`coin_bezel_ring_${sideTag}`, bezelGeo, matBronze));
        bezelGeo.dispose();
    }

    // Mount Front (+Z) and Back (-Z) Engraved Medallion Decals on unobstructed flat field faces
    const decalDiam = L.rField * 1.80;
    mountSurfaceDecal('coin_obverse_engraving', fieldMesh, matDecalFront, [decalDiam, decalDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });
    mountSurfaceDecal('coin_reverse_engraving', fieldMesh, matDecalBack, [decalDiam, decalDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // 12 Chunky Milled Edge Reeds around coin perimeter (staggered between 4 cardinal bosses)
    const reedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, L.halfRim * 1.48, 0.004 * S, 1, 2.4));
    for (let i = 0; i < 16; i++) {
        if (i % 4 === 0) continue;
        const ang = (i / 16) * Math.PI * 2;
        const reed = makeMesh(`coin_edge_reed_${i}`, reedGeo, matBronze);
        reed.position.set(Math.cos(ang) * (L.rCoin - 0.001 * S), Math.sin(ang) * (L.rCoin - 0.001 * S), 0);
        reed.rotation.z = ang;
        coinGroup.add(reed);
    }
    reedGeo.dispose();

    // 4 Cardinal Gilded Clasp Bosses + Faceted Spectral Gems (embedded into rim perimeter)
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.034 * S, L.halfRim * 2.18, 0.006 * S, 2, 2.3));
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    const cardinalLabels = ['east', 'north', 'west', 'south'];
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const boss = makeMesh(`coin_cardinal_boss_${cardinalLabels[i]}`, bossGeo, matBrass);
        boss.position.set(c * (L.rCoin - 0.006 * S), s * (L.rCoin - 0.006 * S), 0);
        boss.rotation.z = ang;
        coinGroup.add(boss);

        const gem = makeMesh(`coin_cardinal_gem_${cardinalLabels[i]}`, gemGeo, matEmissive, false);
        gem.position.set(c * (L.rCoin + 0.005 * S), s * (L.rCoin + 0.005 * S), 0);
        gem.rotation.z = ang;
        corePivot.add(gem);
    }
    bossGeo.dispose();
    gemGeo.dispose();

    // Sculpted Top Filigree Bail Crown + Matte Velvet Cord Collar (guarantees top-down silhouette & PBR contrast)
    const bailPts = [];
    for (let k = 0; k <= 10; k++) {
        const a = -0.15 * Math.PI + (k / 10) * 1.30 * Math.PI;
        bailPts.push([Math.cos(a) * L.rBail, L.rCoin + 0.018 * S + Math.sin(a) * L.rBail * 0.92, 0]);
    }
    const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0095 * S, 14, 8, { profile: 'round' }));
    coinGroup.add(markNamedPart(makeMesh('coin_top_bail_loop', bailGeo, matBrass)));
    bailGeo.dispose();

    const cordPts = [];
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        cordPts.push([Math.cos(a) * 0.022 * S, L.rCoin + 0.006 * S, Math.sin(a) * (L.halfRim + 0.007 * S)]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 12, 6, { closed: true });
    coinGroup.add(makeMesh('coin_bail_cord_wrap', cordGeo, matVelvet));
    cordGeo.dispose();

    // Sculpted Obsidian & Brass Ferry-Prow Display Cradle (structure knob)
    if (hasCradleStand) {
        const cradleGroup = makeGroup('ferryman_cradle_stand');
        animGroup.add(cradleGroup);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, 0.034 * S, L.plinthD, 0.008 * S, 2, 2.3, 0.92));
        const baseMesh = markNamedPart(makeMesh('cradle_obsidian_base', baseGeo, matStone));
        baseMesh.position.set(0, 0.017 * S, 0);
        cradleGroup.add(baseMesh);
        baseGeo.dispose();

        const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.80, 0.007 * S, 2, 2.3, 0.94));
        const tierMesh = makeMesh('cradle_obsidian_tier', tierGeo, matStone);
        tierMesh.position.set(0, 0.044 * S, 0);
        cradleGroup.add(tierMesh);
        tierGeo.dispose();

        const cushionGeo = makeRoundedBox(L.plinthW * 0.66, 0.018 * S, L.plinthD * 0.56, 0.006 * S, 2, 2.5);
        const cushionMesh = markNamedPart(makeMesh('cradle_velvet_cushion', cushionGeo, matVelvet));
        cushionMesh.position.set(0, 0.060 * S, 0);
        cradleGroup.add(cushionMesh);
        cushionGeo.dispose();

        // Twin Sculpted Brass Wave-Prow Cradle Arms hugging lower coin edge
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const armPts = [];
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const ang = -Math.PI * 0.5 + sgn * (0.16 + t * 0.52) * Math.PI;
                const rad = L.rCoin + (0.014 - t * 0.004) * S;
                armPts.push([Math.cos(ang) * rad, L.coinCenterY + Math.sin(ang) * rad, 0]);
            }
            const armRadii = [0.013 * S, 0.011 * S, 0.009 * S, 0.0075 * S];
            const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, armRadii, 14, 8, { profile: 'strap', aspect: 1.45 }));
            cradleGroup.add(makeMesh(`cradle_prow_arm_${sideTag}`, armGeo, matBrass));
            armGeo.dispose();

            // Support strut anchoring arm into obsidian tier
            const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.044 * S, 0.005 * S, 1, 2.3));
            const foot = makeMesh(`cradle_arm_collar_${sideTag}`, footGeo, matBronze);
            foot.position.set(sgn * L.rCoin * 0.58, 0.056 * S, 0);
            cradleGroup.add(foot);
            footGeo.dispose();
        }

        // Front & Back Brass Name Plates + 4 Corner Rivets
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.44, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.3));
        for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
            const plate = makeMesh(`cradle_brass_plate_${sideTag}`, plateGeo, matBrass);
            plate.position.set(0, 0.018 * S, sgn * (L.plinthD * 0.48 + 0.002 * S));
            cradleGroup.add(plate);
        }
        plateGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (const [ri, rx, rz] of [
            [1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]
        ]) {
            const rivet = makeMesh(`cradle_corner_rivet_${ri}`, rivetGeo, matBrass);
            rivet.position.set(rx * L.plinthW * 0.41, 0.033 * S, rz * L.plinthD * 0.39);
            cradleGroup.add(rivet);
        }
        rivetGeo.dispose();

        addAutoCollider(cradleGroup, { name: 'col_ferryman_cradle', type: 'box', parentNode: cradleGroup, layer: 'pickup' });
    }

    // Hovering Spectral Runic Orbit Ring (structure knob, strictly outside maxBodyOuterR + 0.025*S)
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: {
                spinRpm: roleProfile.idleMotion.spinRpm || 18,
                spinAxis: 'y'
            }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.30, 0, -0.22], pos: [0, 0, 0] });

        const ringPts = [];
        for (let k = 0; k <= 28; k++) {
            const a = (k / 28) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const orbitGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0065 * S, 32, 6, { closed: true, profile: 'strap', aspect: 1.35 }));
        const orbitMesh = markNamedPart(makeMesh('coin_spectral_orbit_ring', orbitGeo, matBrass, false));
        orbitMesh.userData.allowFloat = true;
        ringOffset.add(orbitMesh);
        orbitGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(L.rMote, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const mote = makeMesh(`coin_orbit_mote_${i + 1}`, moteGeo, matEmissive, false);
            mote.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            mote.userData.allowFloat = true;
            ringOffset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coinCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(coinGroup, { name: 'col_ferryman_coin_main', type: 'box', parentNode: coinGroup, layer: 'pickup' });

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