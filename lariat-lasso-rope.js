// Asset: lariat_lasso_rope | Pack: wild_west | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'lariat_lasso_rope',
    name: 'Lariat Lasso Rope',
    pack: 'wild_west',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equipment_tool'],
    sceneTags: ['rope', 'lasso', 'lariat', 'cowboy', 'wild_west', 'utilitarian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.73 },
    parameters: {
        wearMode: { type: 'select', group: 'style', default: 'coiled', options: ['coiled', 'open_lasso'] },
        ropeColor: { type: 'color', group: 'style', default: '' },
        coilTurns: { type: 'number', group: 'proportion', default: 5.5, min: 3.5, max: 7.5, step: 0.5 },
        hasLeatherHondo: { type: 'boolean', group: 'structure', default: true },
        weatheringLevel: { type: 'select', group: 'style', default: 'subtle', options: ['none', 'subtle', 'worn'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cowboy Lariat', values: { wearMode: 'coiled', ropeColor: '', coilTurns: 5.5, hasLeatherHondo: true, weatheringLevel: 'subtle', scale: 1.0 } },
        compact_min: { label: 'Small Pocket Rope', values: { wearMode: 'coiled', ropeColor: '', coilTurns: 3.5, hasLeatherHondo: false, weatheringLevel: 'none', scale: 0.80 } },
        grand_max: { label: 'Master Long Cattle Lariat', values: { wearMode: 'coiled', ropeColor: '', coilTurns: 7.5, hasLeatherHondo: true, weatheringLevel: 'worn', scale: 1.25 } },
        night_or_state: { label: 'Luminous Glow Lasso', values: { wearMode: 'open_lasso', ropeColor: '#00E5FF', coilTurns: 4.5, hasLeatherHondo: true, weatheringLevel: 'subtle', scale: 1.0 } },
        alt_silhouette: { label: 'Raw Fiber Lasso Loop', values: { wearMode: 'open_lasso', ropeColor: '#C93B4B', coilTurns: 5.0, hasLeatherHondo: false, weatheringLevel: 'worn', scale: 1.0 } }
    },
    relatedAssets: ['cowboy_leather_boots', 'sheriff_star_badge', 'outlaw_lever_action_rifle', 'wild_west_stagecoach'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const wearMode = pick(options.wearMode, ['coiled', 'open_lasso'], 'coiled');
    const ropeColor = typeof options.ropeColor === 'string' ? options.ropeColor.trim() : '';
    const coilTurns = clamp(options.coilTurns, 3.5, 7.5, 5.5);
    const hasLeatherHondo = options.hasLeatherHondo !== undefined ? Boolean(options.hasLeatherHondo) : true;
    const weatheringLevel = pick(options.weatheringLevel, ['none', 'subtle', 'worn'], 'subtle');
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ wearMode, ropeColor, coilTurns, hasLeatherHondo, weatheringLevel, scale: S });

    const PALETTES = {
        none: { rope: '#E2C285', leather: '#5A3A22', brass: '#D4A24C' },
        subtle: { rope: '#D2AF74', leather: '#4E2F1A', brass: '#BCA05A' },
        worn: { rope: '#B79965', leather: '#3B2313', brass: '#9A844B' }
    };
    const pal = PALETTES[weatheringLevel] || PALETTES.subtle;
    const ropeHex = resolveHex(ropeColor, pal.rope);

    const L = strictLayout({
        S,
        rCoil: 0.16 * S,
        rStrand: 0.015 * S,
        coilHeight: 0.08 * S,
        loopRadius: 0.28 * S
    });

    // 5-Tier PBR Roughness settings matching Chibi Pop-Mart tactile quality standards
    const matRope = makeMat('mat_rope_fiber', 'primary_surface', {
        color: ropeHex,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'cloth',
        weathering: weatheringLevel === 'none' ? 'none' : weatheringLevel === 'subtle' ? 'subtle' : 'worn'
    });

    const matLeather = makeMat('mat_rope_leather', 'organic_skin', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });

    const matBrass = makeMat('mat_rope_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.weatheringLevel] || PALETTES.subtle;
        const rColor = rHex(applied.ropeColor, p.rope);
        if (matByName.mat_rope_fiber) matByName.mat_rope_fiber.color.set(rColor);
        if (matByName.mat_rope_leather) matByName.mat_rope_leather.color.set(p.leather);
        if (matByName.mat_rope_brass) matByName.mat_rope_brass.color.set(p.brass);
    });

    if (wearMode === 'coiled') {
        // Sculpt coiled rope bundle around the central spool using multi-layered segments
        const turnsCount = Math.floor(coilTurns);
        for (let turn = 0; turn < turnsCount; turn++) {
            const progress = turn / (turnsCount - 1 || 1);
            const yOffset = (progress - 0.5) * L.coilHeight + 0.03 * S;
            const coilRadius = L.rCoil + Math.sin(progress * Math.PI) * 0.012 * S;

            const coilPts = [];
            const segments = 24;
            for (let i = 0; i <= segments; i++) {
                const ang = (i / segments) * Math.PI * 2.0;
                // Add minor organic variation/tilt of +/- 2 degrees matching vinyl chibi standards
                const rOffset = Math.sin(ang * 3 + turn) * 0.003 * S;
                coilPts.push([
                    Math.cos(ang) * (coilRadius + rOffset),
                    yOffset + Math.cos(ang * 4) * 0.002 * S,
                    Math.sin(ang) * (coilRadius + rOffset)
                ]);
            }

            const coilGeo = makeTaperedTube(coilPts, L.rStrand, 16, 6, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`rope_coil_turn_${turn + 1}`, coilGeo, matRope)));
            coilGeo.dispose();
        }

        // Leather strap buckle tying the coil together at the back
        const strapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCoil - 0.015 * S, L.coilHeight * -0.6],
            [L.rCoil + 0.018 * S, L.coilHeight * -0.5],
            [L.rCoil + 0.018 * S, L.coilHeight * 0.6],
            [L.rCoil - 0.015 * S, L.coilHeight * 0.7]
        ], 12));
        const strapMesh = makeMesh('rope_leather_strap', strapGeo, matLeather);
        strapMesh.rotation.y = Math.PI * 0.25;
        strapMesh.position.y = L.coilHeight * 0.5 + 0.03 * S;
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const metalBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.035 * S, 0.032 * S, 0.005 * S, 1, 2.0));
        const buckleMesh = makeMesh('rope_strap_buckle', metalBuckleGeo, matBrass);
        buckleMesh.position.set(Math.cos(Math.PI * 0.25) * (L.rCoil + 0.019 * S), L.coilHeight * 0.5 + 0.03 * S, Math.sin(Math.PI * 0.25) * (L.rCoil + 0.019 * S));
        buckleMesh.rotation.y = -Math.PI * 0.25;
        animGroup.add(buckleMesh);
        metalBuckleGeo.dispose();

        // Decorative whip end/clasp resting next to the coil
        if (hasLeatherHondo) {
            const hondoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5));
            const hondoMesh = makeMesh('rope_leather_hondo', hondoGeo, matLeather);
            hondoMesh.position.set(L.rCoil * 0.85, 0.02 * S, L.rCoil * 0.85);
            hondoMesh.rotation.set(0.2, 0.5, -0.4);
            animGroup.add(hondoMesh);
            hondoGeo.dispose();
        }

    } else if (wearMode === 'open_lasso') {
        // Open lasso configuration with lasso loop spread outwards
        const loopPts = [];
        const segments = 32;
        const baseCenterY = 0.022 * S;

        for (let i = 0; i <= segments; i++) {
            const ang = (i / segments) * Math.PI * 2.0;
            // Elliptical distortion to look like an authentic thrown lasso resting on the ground
            const radiusX = L.loopRadius * 1.15;
            const radiusZ = L.loopRadius * 0.88;
            loopPts.push([
                Math.cos(ang) * radiusX,
                baseCenterY + Math.sin(ang * 2) * 0.008 * S,
                Math.sin(ang) * radiusZ
            ]);
        }

        const loopGeo = makeTaperedTube(loopPts, L.rStrand * 0.9, 24, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('rope_open_loop', loopGeo, matRope)));
        loopGeo.dispose();

        // Handheld leash segment trailing behind the lasso loop
        const trailPts = [
            [L.loopRadius * 0.9, baseCenterY, 0],
            [L.loopRadius * 0.5, baseCenterY, -0.1 * S],
            [L.loopRadius * 0.1, baseCenterY, -0.22 * S],
            [-0.05 * S, baseCenterY + 0.02 * S, -0.35 * S],
            [-0.12 * S, baseCenterY + 0.04 * S, -0.45 * S]
        ];
        const trailGeo = makeTaperedTube(trailPts, L.rStrand * 0.85, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh('rope_leash_tail', trailGeo, matRope));
        trailGeo.dispose();

        // Hondo loop lock element sliding along the loop
        if (hasLeatherHondo) {
            const hondoJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5));
            const hondoJointMesh = makeMesh('rope_sliding_hondo', hondoJointGeo, matLeather);
            hondoJointMesh.position.set(L.loopRadius * 0.9, baseCenterY, 0);
            hondoJointMesh.rotation.y = Math.PI * 0.1;
            animGroup.add(hondoJointMesh);
            hondoJointGeo.dispose();

            const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rStrand * 1.1, -0.008 * S],
                [L.rStrand * 1.5, -0.004 * S],
                [L.rStrand * 1.5, 0.004 * S],
                [L.rStrand * 1.1, 0.008 * S]
            ], 10));
            const grommetMesh = makeMesh('rope_hondo_brass_grommet', grommetGeo, matBrass);
            grommetMesh.position.set(L.loopRadius * 0.9, baseCenterY, 0);
            grommetMesh.rotation.z = Math.PI * 0.5;
            animGroup.add(grommetMesh);
            grommetGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.coilHeight * 0.5 + 0.02 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lasso_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}